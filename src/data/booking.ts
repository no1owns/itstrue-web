// Booking inquiry configuration (Figma 347:362 / 533:1702, refined form 606:1759 / 606:1833).
//
// The booking form has no backend. "Send inquiry" validates the form and opens
// the visitor's own email app with a prefilled message addressed to
// `bookingRecipient`; the visitor sends it themselves. A managed form backend is
// a post-launch decision. Nothing on the page says an inquiry was "sent".
//
// `bookingRecipient` is the ONE place the booking address is set. It receives the
// private submissions and is deliberately separate from the public business
// contact details in `brand` (src/data/home.ts), which are shown to visitors and
// used in the footer. It can change at any time: edit it here only.
export const bookingRecipient = 'juliandorsey155@gmail.com';

/** Inquiry types offered in the form. `value` is what ?type= preselects. */
export const inquiryTypes = [
  { value: 'performance', label: 'Performance (music, tap, hip-hop, live show)' },
  { value: 'hosting', label: 'Hosting or appearance' },
  { value: 'acting', label: 'Acting or casting' },
  { value: 'modeling', label: 'Modeling' },
  { value: 'partnership', label: 'Content or brand partnership' },
  { value: 'production', label: 'Production, engineering or artist development' },
  { value: 'podcast', label: 'TwinWay Podcast' },
  { value: 'press', label: 'Press or media' },
  { value: 'other', label: 'Something else' },
] as const;

export type InquiryTypeValue = (typeof inquiryTypes)[number]['value'];

/** The three pathways shown above the form (Figma 509:1184). */
export const servicePathways = [
  { title: 'Performance', text: 'Music, tap, hip-hop, live shows and event hosting.' },
  { title: 'Creative', text: 'Acting, modeling, content and brand partnerships.' },
  { title: 'Production', text: 'Engineering, production and artist development.' },
];
