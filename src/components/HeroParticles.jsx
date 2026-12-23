import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

/*
 * Hero animation: scattered company knowledge → data layer → answer with source.
 *
 * Plain Canvas 2D, no library. Every particle has a start position, a target and
 * a phase offset. One cycle (CYCLE_MS) per particle: drift (20 %), travel with
 * easing (20 %), hold at the target (~55 %), fade out, restart. Because the
 * offsets are spread evenly, the document is always recognisable.
 * About 18 % of the particles are "rejected": they bounce off the layer and
 * drift back (outdated or unapproved content does not get through).
 *
 * Layout: left → right from the sm breakpoint (640 px), top → bottom below it.
 * The HTML labels below are positioned with the same fractions as geom().
 */

const CYCLE_MS = 14000;
const REJECT_SHARE = 0.18;
const VERTICAL_QUERY = '(max-width: 639px)';
const MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const COLOR_STEPS = 12;

// Deterministic random numbers so a resize keeps the same picture.
const mulberry32 = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const easeInOutCubic = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const easeInQuad = (k) => k * k;
const easeOutCubic = (k) => 1 - Math.pow(1 - k, 3);
const clamp01 = (k) => (k < 0 ? 0 : k > 1 ? 1 : k);

const hexToRgb = (hex) => {
  const h = hex.trim().replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const readColors = (el) => {
  const css = getComputedStyle(el);
  const v = (name, fallback) => css.getPropertyValue(name).trim() || fallback;
  const grey = hexToRgb(v('--text-faint', '#8a8f98'));
  const blue = hexToRgb(v('--primary', '#1a237e'));
  const steps = [];
  for (let i = 0; i < COLOR_STEPS; i++) {
    const k = i / (COLOR_STEPS - 1);
    const c = grey.map((g, j) => Math.round(g + (blue[j] - g) * k));
    steps.push(`rgb(${c[0]},${c[1]},${c[2]})`);
  }
  return {
    steps,
    primary: v('--primary', '#1a237e'),
    tint: v('--primary-tint', '#e8eaf6'),
    slot: v('--border-strong', '#cdc9bd'),
  };
};

/** Zones in screen pixels. `u` is the flow axis (x horizontal, y vertical). */
const geom = (W, H, vertical) => {
  if (vertical) {
    const docTop = 0.56 * H;
    const docBottom = 0.975 * H;
    let dh = docBottom - docTop;
    let dw = dh / 1.3;
    if (dw > 0.8 * W) { dw = 0.8 * W; dh = dw * 1.3; }
    return {
      vertical,
      scatter: { u0: 0.085 * H, u1: 0.35 * H, v0: 0.06 * W, v1: 0.94 * W },
      bar: { u: 0.44 * H, thick: 5, v0: 0.06 * W, v1: 0.94 * W },
      doc: { x: W / 2 - dw / 2, y: (docTop + docBottom) / 2 - dh / 2, w: dw, h: dh },
    };
  }
  const top = 44;
  const bottom = H - 48;
  let dh = (bottom - top) * 0.92;
  let dw = dh / 1.3;
  if (dw > 0.36 * W) { dw = 0.36 * W; dh = dw * 1.3; }
  return {
    vertical,
    scatter: { u0: 0.04 * W, u1: 0.36 * W, v0: top + 6, v1: bottom - 6 },
    bar: { u: 0.5 * W, thick: 6, v0: top - 6, v1: bottom + 6 },
    doc: { x: 0.95 * W - dw, y: (top + bottom) / 2 - dh / 2, w: dw, h: dh },
  };
};

/** Line segments that make up the document: frame, heading, text lines, source. */
const docSegments = ({ x, y, w, h }) => {
  const pad = w * 0.13;
  const xl = x + pad;
  const iw = w - 2 * pad;
  const segs = [
    // frame (closed: endpoints are skipped when sampling)
    { x0: x, y0: y, x1: x + w, y1: y, closed: true },
    { x0: x + w, y0: y, x1: x + w, y1: y + h, closed: true },
    { x0: x + w, y0: y + h, x1: x, y1: y + h, closed: true },
    { x0: x, y0: y + h, x1: x, y1: y, closed: true },
    // heading, two rows for weight
    { x0: xl, y0: y + h * 0.14, x1: xl + iw * 0.55, y1: y + h * 0.14 },
    { x0: xl, y0: y + h * 0.14 + 3.5, x1: xl + iw * 0.55, y1: y + h * 0.14 + 3.5 },
  ];
  [1, 0.94, 0.98, 0.86, 0.6].forEach((len, i) => {
    const ly = y + h * (0.3 + i * 0.085);
    segs.push({ x0: xl, y0: ly, x1: xl + iw * len, y1: ly });
  });
  const sy = y + h * 0.84;
  const sx = xl + 10;
  const sLen = iw * 0.62;
  segs.push({ x0: sx, y0: sy, x1: sx + sLen, y1: sy });
  return {
    segs,
    marker: { x: xl, y: sy - 2.5, s: 5 },
    band: { x: xl - 4, y: sy - 5.5, w: sLen + 18, h: 11 },
  };
};

const sampleSegments = (segs, count) => {
  const lengths = segs.map((s) => Math.hypot(s.x1 - s.x0, s.y1 - s.y0));
  const total = lengths.reduce((a, b) => a + b, 0);
  const step = total / count;
  const pts = [];
  segs.forEach((s, i) => {
    const n = Math.max(1, Math.round(lengths[i] / step));
    const last = s.closed ? n - 1 : n;
    for (let j = 0; j <= last; j++) {
      const k = j / n;
      pts.push(s.x0 + (s.x1 - s.x0) * k, s.y0 + (s.y1 - s.y0) * k);
    }
  });
  return pts;
};

const build = (W, H, vertical) => {
  const g = geom(W, H, vertical);
  const rand = mulberry32(20261223);
  const doc = docSegments(g.doc);
  const accepted = vertical ? 270 : 660;
  const slots = sampleSegments(doc.segs, accepted);
  const nA = slots.length / 2;
  const nR = Math.round((nA * REJECT_SHARE) / (1 - REJECT_SHARE));
  const n = nA + nR;

  const p = {
    n,
    sx: new Float32Array(n), sy: new Float32Array(n),
    tx: new Float32Array(n), ty: new Float32Array(n),
    off: new Float32Array(n), dph: new Float32Array(n),
    rejected: new Uint8Array(n),
  };
  const toXY = (u, v) => (vertical ? [v, u] : [u, v]);
  const { scatter, bar } = g;
  const contactU = bar.u - bar.thick / 2 - 2.5;

  // Shuffle targets so neighbouring slots do not arrive together.
  const order = Array.from({ length: nA }, (_, i) => i);
  for (let i = nA - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  for (let i = 0; i < n; i++) {
    const u = scatter.u0 + rand() * (scatter.u1 - scatter.u0);
    const v = scatter.v0 + rand() * (scatter.v1 - scatter.v0);
    const [sx, sy] = toXY(u, v);
    p.sx[i] = sx; p.sy[i] = sy;
    p.off[i] = (i + rand() * 0.5) / n;
    p.dph[i] = rand() * Math.PI * 2;
    if (i < nA) {
      const s = order[i];
      p.tx[i] = slots[2 * s]; p.ty[i] = slots[2 * s + 1];
    } else {
      p.rejected[i] = 1;
      const [cx, cy] = toXY(contactU, v);
      p.tx[i] = cx; p.ty[i] = cy;
    }
  }
  // Interleave offsets between accepted and rejected so both are spread over the cycle.
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [p.off[i], p.off[j]] = [p.off[j], p.off[i]];
  }

  return { g, doc, slots, p, radius: vertical ? 1.25 : 1.35 };
};

const HeroParticles = () => {
  const { translations } = useLanguage();
  const t = translations.hero.flow;
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const controlRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionMq = window.matchMedia(MOTION_QUERY);
    const verticalMq = window.matchMedia(VERTICAL_QUERY);
    const colors = readColors(box);
    let scene = null;
    let staticLayer = null;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let time = 0;
    let last = 0;
    let raf = 0;
    let inView = true;
    let pausedByUser = false;

    const drawStaticLayer = () => {
      staticLayer = document.createElement('canvas');
      staticLayer.width = canvas.width;
      staticLayer.height = canvas.height;
      const s = staticLayer.getContext('2d');
      s.setTransform(dpr, 0, 0, dpr, 0, 0);
      const { g, doc, slots } = scene;
      // Source line highlight and marker
      s.fillStyle = colors.tint;
      s.fillRect(doc.band.x, doc.band.y, doc.band.w, doc.band.h);
      s.fillStyle = colors.primary;
      s.fillRect(doc.marker.x, doc.marker.y, doc.marker.s, doc.marker.s);
      // Empty slots of the document, very faint
      s.fillStyle = colors.slot;
      s.beginPath();
      for (let i = 0; i < slots.length; i += 2) {
        s.moveTo(slots[i] + 0.7, slots[i + 1]);
        s.arc(slots[i], slots[i + 1], 0.7, 0, Math.PI * 2);
      }
      s.fill();
      // The data layer
      s.fillStyle = colors.primary;
      const { bar } = g;
      if (g.vertical) s.fillRect(bar.v0, bar.u - bar.thick / 2, bar.v1 - bar.v0, bar.thick);
      else s.fillRect(bar.u - bar.thick / 2, bar.v0, bar.thick, bar.v1 - bar.v0);
    };

    const draw = (still) => {
      const { g, p, radius } = scene;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(staticLayer, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const paths = colors.steps.map(() => new Path2D());
      const cycle = time / CYCLE_MS;
      const tSec = time / 1000;
      const barU = g.bar.u;
      const vertical = g.vertical;

      for (let i = 0; i < p.n; i++) {
        let x;
        let y;
        let r = radius;
        let colorK = 0;
        const rej = p.rejected[i] === 1;

        if (still) {
          // Reduced motion: finished document, rejected points stay scattered.
          x = rej ? p.sx[i] : p.tx[i];
          y = rej ? p.sy[i] : p.ty[i];
          colorK = rej ? 0 : 1;
        } else {
          const ph = (cycle + p.off[i]) % 1;
          const a = p.dph[i];
          // Slow drift around the start position
          const dx = p.sx[i] + Math.sin(tSec * 0.55 + a) * 3.5;
          const dy = p.sy[i] + Math.cos(tSec * 0.43 + a * 1.7) * 3.5;

          if (ph < 0.2) {
            x = dx; y = dy;
          } else if (!rej) {
            if (ph < 0.4) {
              const k = easeInOutCubic((ph - 0.2) / 0.2);
              x = dx + (p.tx[i] - dx) * k;
              y = dy + (p.ty[i] - dy) * k;
            } else {
              x = p.tx[i]; y = p.ty[i];
            }
          } else if (ph < 0.3) {
            const k = easeInQuad((ph - 0.2) / 0.1);
            x = dx + (p.tx[i] - dx) * k;
            y = dy + (p.ty[i] - dy) * k;
          } else if (ph < 0.46) {
            const k = easeOutCubic((ph - 0.3) / 0.16);
            x = p.tx[i] + (dx - p.tx[i]) * k;
            y = p.ty[i] + (dy - p.ty[i]) * k;
          } else {
            x = dx; y = dy;
          }

          if (ph < 0.03) r *= ph / 0.03;
          else if (ph > 0.94) r *= (1 - ph) / 0.06;
          if (!rej) colorK = clamp01(((vertical ? y : x) - (barU - 4)) / 26);
        }

        if (r < 0.15) continue;
        const path = paths[Math.round(colorK * (COLOR_STEPS - 1))];
        path.moveTo(x + r, y);
        path.arc(x, y, r, 0, Math.PI * 2);
      }

      for (let c = 0; c < paths.length; c++) {
        ctx.fillStyle = colors.steps[c];
        ctx.fill(paths[c]);
      }
    };

    const shouldRun = () =>
      !motionMq.matches && !pausedByUser && inView && document.visibilityState === 'visible';

    const frame = (now) => {
      raf = 0;
      if (!shouldRun()) return;
      // Cap the step so a stalled frame does not jump the animation.
      time += Math.min(now - last, 50);
      last = now;
      draw(false);
      raf = requestAnimationFrame(frame);
    };

    const update = () => {
      if (shouldRun()) {
        if (!raf) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      W = rect.width;
      H = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      scene = build(W, H, verticalMq.matches);
      drawStaticLayer();
      draw(motionMq.matches);
      update();
    };

    const onMotion = () => {
      setReduced(motionMq.matches);
      if (scene) draw(motionMq.matches);
      update();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[entries.length - 1].isIntersecting;
        update();
      },
      { threshold: 0 },
    );
    io.observe(box);
    document.addEventListener('visibilitychange', update);
    motionMq.addEventListener('change', onMotion);
    setReduced(motionMq.matches);

    controlRef.current = {
      setPaused: (value) => {
        pausedByUser = value;
        update();
      },
    };

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
      motionMq.removeEventListener('change', onMotion);
      controlRef.current = null;
      staticLayer = null;
    };
  }, []);

  const toggle = () => {
    const next = !paused;
    setPaused(next);
    controlRef.current?.setPaused(next);
  };

  // Below sm: left-aligned with the bar, above each zone (the pause button sits top right).
  // From sm: sources and answer in a row at the bottom, the layer label on top of the bar.
  const label = 'absolute whitespace-nowrap font-mono text-[11.5px] leading-none';

  return (
    <figure
      ref={boxRef}
      className="panel relative h-[500px] overflow-hidden sm:h-[420px] lg:h-[460px]"
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={t.label}
        className="absolute inset-0 h-full w-full"
      />

      <figcaption>
        <span className={`${label} left-[6%] top-[18px] text-[var(--text-muted)] sm:left-[4%] sm:top-auto sm:bottom-[18px]`}>
          {t.scattered}
        </span>
        <span className={`${label} left-[6%] top-[calc(44%-26px)] text-[var(--primary)] sm:left-1/2 sm:top-[18px] sm:-translate-x-1/2`}>
          {t.layer}
        </span>
        <span className={`${label} left-[6%] top-[calc(56%-24px)] text-[var(--primary)] sm:left-auto sm:right-[5%] sm:top-auto sm:bottom-[18px]`}>
          {t.answer}
        </span>
      </figcaption>

      {!reduced && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={paused}
          aria-label={paused ? t.play : t.pause}
          className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--text)]"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" fill="currentColor">
            {paused ? <path d="M2 1l7 4-7 4z" /> : <path d="M2 1h2v8H2zM6 1h2v8H6z" />}
          </svg>
          {paused ? t.playShort : t.pauseShort}
        </button>
      )}
    </figure>
  );
};

export default HeroParticles;
