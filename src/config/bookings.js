// Booking URLs configuration (Microsoft Bookings)
// Direct link to the Engpass-Check service, so visitors land on the calendar
// without having to pick a service first.

const ENGPASS_CHECK =
  'https://bookings.cloud.microsoft/book/ITAssessment1@strali.solutions/s/BGfjgTUS00GW7U4E13CLsA2';

export const BOOKING_URLS = {
  // Engpass-Check booking (used on /assessment page)
  itAssessment: ENGPASS_CHECK,

  // Booking box in the contact section
  initialAssessment: ENGPASS_CHECK,
};

export default BOOKING_URLS;
