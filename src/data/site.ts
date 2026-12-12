// Language-independent site data. All visible text lives in src/i18n/messages/<lang>.json.

export const site = {
  name: 'Pension Mylos',
  phone: '+30 2841 14 15 17',
  phoneHref: 'tel:+302841141517',
  email: 'info@pensionmylos.com',
  mapsUrl: 'https://maps.google.com/?q=Pension+Mylos+Agios+Nikolaos',
  /** Facts for the structured data (schema.org) — keep in step with messages.faq. */
  geo: { lat: 35.190716, lng: 25.716328 },
  numberOfRooms: 5,
  checkinTime: '14:00',
  checkoutTime: '12:00',
  amenities: [
    'Sea view',
    'Private balcony',
    'Private bathroom',
    'Air conditioning',
    'Free Wi-Fi',
    'Refrigerator',
    'Flat-screen TV',
    'Breakfast arranged at a nearby beach restaurant',
    'Free parking nearby',
    'Beach nearby',
  ],
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3260.632299986605!2d25.716328428516587!3d35.19071609866514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x6f2a4d10abee6e2b!2sPension+Mylos!5e0!3m2!1sen!2sgr!4v1395611348027',
  social: {
    facebook: 'https://fb.com/pensionmylos',
    instagram: 'https://instagram.com/pensionmylos',
  },
  kayak: 'https://www.kayak.co.uk/Agios-Nikolaos-Hotels-Pension-Mylos.518337.ksp',
  /**
   * Formspree form that emails contact messages to the pension. The browser no
   * longer posts here directly: the Netlify function /api/contact
   * (netlify/functions/contact.mts) checks reCAPTCHA first, then forwards.
   */
  formspree: 'https://formspree.io/f/mdowyaeq',
  /** Netlify function that receives the contact form. */
  contactEndpoint: '/api/contact',
  /**
   * reCAPTCHA v3 (Google Cloud Fraud Defense) SITE key — public, safe to commit.
   * The matching SECRET key lives only in the Netlify environment variable
   * RECAPTCHA_SECRET_KEY.
   */
  recaptchaSiteKey: '6Ld94RsuAAAAAIUoXcfrfvBZfLRlFphkjtAjfe6s',
  /**
   * reCAPTCHA Enterprise checkbox key (Google Cloud project "pension-mylos"),
   * loaded via enterprise.js only when the v3 score is too low. It has no
   * secret: the function verifies its tokens by creating an assessment, using
   * the API key in the Netlify environment variable RECAPTCHA_ENTERPRISE_API_KEY.
   * Leave empty to reject low scores instead.
   */
  recaptchaChallengeSiteKey: '6LcBkBsuAAAAALXF-_13L7V7qBZNoN0uxa5hXkmf',
  mailchimp: {
    action: 'https://pensionmylos.us10.list-manage.com/subscribe/post?u=f48d4d634ff736e7fd7478dcd&id=d9029da3c9',
    honeypot: 'PensionMylos_form',
  },
};

/** Beds24 property id — taken from the "Book Now" button on the current site. */
export const BEDS24_PROPID = '116338';
export const beds24 = {
  propid: BEDS24_PROPID,
  /** Public availability endpoint (Beds24 JSON API v1, no key needed, CORS-enabled). */
  availabilityApi: 'https://api.beds24.com/json/getAvailabilities',
  /** Beds24's own booking page: the no-JavaScript fallback of the search form. */
  bookingPage: 'https://beds24.com/booking2.php',
  /** Same page, opened full-window: the "problems? book there instead" link. */
  directUrl: `https://beds24.com/booking2.php?propid=${BEDS24_PROPID}&referer=pensionmylos.com`,
  /**
   * Taxes added on top of the per-stay room price Beds24 quotes, as configured
   * in the Beds24 account (VAT 13 %, municipal tax 0.75 %, climate fee €2 per
   * room per night). Applied per room by src/lib/booking-math.ts — in the
   * browser (what the guest sees), in the Netlify functions (what Stripe
   * charges) and as invoice lines on the Beds24 booking. Update here if the
   * taxes change in Beds24.
   */
  taxes: { vat: 0.13, municipal: 0.0075, climatePerRoomNight: 2 },
};

/** Main navigation: path (without language prefix) + key in messages.nav. */
export const nav = [
  { key: 'pension', path: '/#about' },
  { key: 'location', path: '/#location' },
  { key: 'blog', path: '/blog/' },
  { key: 'contact', path: '/#contact' },
] as const;

/** "Sights of interest", in the same order as messages.location.sights. */
export const sightModes: ('walk' | 'drive')[] = [
  'walk', 'walk', 'walk', 'walk', 'walk', 'walk', 'walk',
  'drive', 'drive', 'drive', 'drive', 'drive',
];

// The scroll film. Each scene is one cut of videos/all.mp4 at the marks
// 0:00, 4:23, 9:18, 13:15, 18:20, 25:25 (seconds:frames @ 30 fps).
// Scene texts are in messages.film.scenes (same order).
export const film = [
  { id: 'town', from: '0:00', to: '4:23', scroll: 1.7, linger: 0.2 },
  { id: 'pension', from: '4:23', to: '9:18', scroll: 1.5, linger: 0.3 },
  { id: 'rooms', from: '9:18', to: '13:15', scroll: 1.4, linger: 0.35 },
  { id: 'view', from: '13:15', to: '18:20', scroll: 1.7, linger: 0.4 },
  { id: 'location', from: '18:20', to: '25:25', scroll: 2.0, linger: 0.3 },
  { id: 'book', from: '25:25', to: 'end', scroll: 1.0, linger: 0 },
] as const;

/**
 * Rooms as set up in Beds24 (ids from the booking page). `msg` = index in
 * messages.rooms for the translated name; rooms without it show `name`
 * (their Beds24 name). Photos are from src/assets/gallery.
 * Any mix of room types can be booked together: each room becomes its own
 * Beds24 booking, grouped (Beds24's own booking page refused to mix the two
 * Airbnb-imported listings with the other rooms; the API has no such limit).
 */
export const bookableRooms = [
  { id: '261964', msg: 0, name: 'Twin Room Panoramic Sea View', photo: 'slider-4' },
  { id: '265730', msg: 1, name: 'Triple Room Panoramic Sea View', photo: 'slider-2' },
  { id: '314270', msg: 2, name: 'Single Room Panoramic View', photo: 'slider-12' },
  { id: '352782', msg: null, name: 'Your First Seat to Mirabello Bay', photo: 'slider-5' },
  { id: '352783', msg: null, name: 'Panorama Mirabello Bay', photo: 'slider-7' },
] as const;
