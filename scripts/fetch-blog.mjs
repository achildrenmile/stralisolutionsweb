/**
 * Build-time fetch of the latest posts from rednil.at (RSS 2.0, DE + EN).
 *
 * Writes src/data/blog.json, which the homepage reads. If a feed cannot be
 * fetched or parsed, the existing entries for that language are kept, so a
 * build never fails because the blog is offline.
 *
 * Feed URLs can be overridden for testing:
 *   BLOG_FEED_DE=... BLOG_FEED_EN=... node scripts/fetch-blog.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'src', 'data', 'blog.json');
const LIMIT = 3;

const FEEDS = {
  de: process.env.BLOG_FEED_DE || 'https://rednil.at/rss.xml',
  en: process.env.BLOG_FEED_EN || 'https://rednil.at/en/rss.xml',
};

const decode = (s = '') =>
  s
    .replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&amp;/g, '&')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1].trim()) : '';
};

export function parseFeed(xml) {
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => {
    const it = m[1];
    const date = new Date(tag(it, 'pubDate'));
    return {
      title: tag(it, 'title'),
      url: tag(it, 'link'),
      date: Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10),
      description: tag(it, 'description'),
    };
  });
  return items
    .filter((i) => i.title && /^https:\/\//.test(i.url))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, LIMIT);
}

async function main() {
  let current = { de: [], en: [] };
  try {
    current = JSON.parse(fs.readFileSync(OUT, 'utf8'));
  } catch {
    // first run: no snapshot yet
  }

  const next = { ...current };
  for (const [lang, url] of Object.entries(FEEDS)) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const posts = parseFeed(await res.text());
      if (posts.length === 0) throw new Error('no items');
      next[lang] = posts;
      console.log(`✓ blog ${lang}: ${posts.length} posts from ${url}`);
    } catch (err) {
      console.warn(`⚠ blog ${lang}: ${err.message} — keeping ${current[lang]?.length || 0} cached posts`);
    }
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(next, null, 2) + '\n');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
