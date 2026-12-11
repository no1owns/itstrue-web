# Owner media handoff / 10 December 2026

Source: Julian's latest owner message and uploaded files. Website parent name superseded to **It's True Entertainment** (singular).

## Event confirmed from owner materials

Moneytakers / Twin Chino & Twin Casso: Scorpio Twins Birthday Bash, Saturday, December 19, 2026.
GLA Soundstage, 6233 Kenwood Ave., Rosedale, MD 21237.
Late-night holiday party + album listening party. Theo Bossed Up (comedy), Misty Blanco (guest), DJ Duke Live (music). Raffle drawing, dance contest, guest performance.
Flyer ticket estimates: $25 advance on Eventbrite, $30 at the door. **Official Eventbrite ticket URL verified:** https://www.eventbrite.com/e/moneytakers-birthday-bash-album-listening-party-tickets-2006005696037. Event time 9 PM–1 AM; doors at 8:40 PM; 18+.
Reservations: Twin Chino 443-977-2750; Twin Casso 443-801-7422; business contact 410-759-1385. Instagram DM @moneytakers_. No start time established. Do not invent one.

## Asset selection

- Primary web event artwork: web-flyers/IMG_0731.webp. This is the complete horizontal event/ticket design showing venue and pricing, and does not print the superseded plural parent-company name.
- Optional promo banner: web-flyers/IMG_0730.webp. Also free of the old plural parent-company spelling.
- Supplementary guest posters: IMG_0677.webp (DJ Duke Live), IMG_0678.webp (Theo Bossed Up), IMG_0682.webp (Misty Blanco). These originals print ITS TRUE ENTERTAINMENTS with final S. Correct the text at the artwork source before publication, or omit those variants initially. Do not misrepresent a patched image as the untouched original.
- Four 18-second promotional clips are in promo-videos/. They are moving promotional flyers, not verified performance footage. They also contain the superseded company spelling and require a corrected export before embedding.

## Engineering handoff

- Site repository: https://github.com/no1owns/itstrue-web
- Route: /events/
- Current Event page now includes owner-supplied event information and verified official Eventbrite ticket link in accessible HTML, and has no Past Appearances section.
- Add the primary flyer in an accessible, responsive, optimized figure, using the originals where legibility requires. No text-as-image only: keep date, venue, guests and contacts as HTML.
- Parent name needs correction in the new wide logo graphic itself, not just image alt text. Existing logo masters/Figma components should be preserved, with a new singular corrected production variant; ensure transparent export and matching site header/footer/favicon treatment where lettering is present.
- Public contact email spelling is owner-supplied and should NOT be automatically edited.
- Preserve git history and old filenames as archival references. Update the active publication surfaces.
- Keep SITE_LIVE false and do not change custom domain/DNS without explicit launch authority.
