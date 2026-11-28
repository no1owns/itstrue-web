// Builds the prefilled email for a booking inquiry. Kept free of imports so the
// form's client script and the tests can both load it.

export interface InquiryValues {
  name: string;
  email: string;
  organization: string;
  phone: string;
  /** Human-readable inquiry type label. */
  type: string;
  date: string;
  location: string;
  budget: string;
  details: string;
}

/** Longest mailto: link most email apps and browsers accept reliably. */
export const MAX_MAILTO_LENGTH = 1900;

const NL = '\r\n';
const clean = (s: string) => s.replace(/\r\n?/g, '\n').trim();

/** Plain-text message: the same text goes in the email body and the copy box. */
export function inquiryText(v: InquiryValues, details = v.details) {
  const line = (label: string, value: string) => (value.trim() ? `${label}: ${clean(value)}` : null);
  const head = [
    line('Name', v.name),
    line('Email', v.email),
    line('Organization', v.organization),
    line('Phone', v.phone),
    line('Inquiry type', v.type),
    line('Event / project date', v.date),
    line('Location', v.location),
    line('Estimated budget', v.budget),
  ].filter((l): l is string => l !== null);
  return [
    ...head,
    '',
    'Project details:',
    clean(details),
    '',
    'Contact consent: I agree to be contacted about this inquiry.',
    'This is an inquiry, not a confirmed booking.',
    'Written on the It’s True Entertainments website booking form.',
  ]
    .join('\n')
    .replace(/\n/g, NL);
}

export const inquirySubject = (v: Pick<InquiryValues, 'name' | 'type'>) =>
  `Booking inquiry: ${v.type} (${clean(v.name)})`;

/** Encoded mailto: link. Long messages are shortened to fit; `shortened` says so. */
export function buildMailto(recipient: string, v: InquiryValues) {
  const subject = inquirySubject(v);
  const make = (details: string) =>
    `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(inquiryText(v, details))}`;
  let href = make(v.details);
  let shortened = false;
  if (href.length > MAX_MAILTO_LENGTH) {
    shortened = true;
    const note = '… [shortened: the full text was copied from the booking page]';
    let details = clean(v.details);
    while (details.length > 0 && make(details + note).length > MAX_MAILTO_LENGTH) {
      details = details.slice(0, Math.max(0, details.length - Math.ceil(details.length / 10)));
    }
    href = make(details + note);
  }
  return { href, subject, text: inquiryText(v), shortened };
}

export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
