# Current design specification
Parent: It's True Entertainments (final S). Moneytakers = music duo/catalog, TwinWay Podcast = media, It's True = fashion concept/lookbook. Spend Dat Bread. Signature: Twin way, no other way. Book the Twins; Request a Quote for unpriced services. Follow current About profile names in Figma, do not rely on historical briefs. No invented inventory, events, episodes, credits, exclusive releases or pricing.
Visual QA complete per design lead at desktop/mobile/tablet. Tablet heroes and supporting specimens guide adaptation; not full tablet pages. Preserve current manual collage refinements and layered artwork.
Typography: Anton Regular uppercase navigation and CTA; navigation 16px desktop/dropdowns/mobile header, 24px expanded mobile. Abril Fatface editorial headlines, Space Grotesk body/UI, Space Mono metadata. Add licensed Anton WOFF2 to existing local font setup (not in previous repository inventory); include license. Extract actual current Figma tokens, not old lime palette or guessed hex values: VariableID:250:3 ground, :4 surface, :5 raised, :6 ivory, :7 gold, :8 on-gold, :9 muted, :10 border. Current gold/ivory/ink.
Reference sizes 1440/768/390. Preserve 44px minimum touch targets, 56px mobile primary buttons. CSS breakpoints validated at intermediate widths.
## Page register
Use https://www.figma.com/design/bvX57yxJtz0jk28wVliaT5/?node-id= and replace colon with hyphen.
|Page|Desktop|Mobile|Tablet hero|Route mapping (verify existing routes)|
|---|---|---|---|---|
|Home|508:3734|526:429|adapt|/|
|About|344:98|533:1005|566:1903|/about/|
|Moneytakers|350:382|533:1080|566:1918|/music/|
|Fashion|350:465|533:1198|566:1934|/shop/ (lookbook only)|
|TwinWay Podcast|346:156|533:1303|566:1950|/podcasts/|
|Acting|346:210|533:1368|566:1965|proposed /acting/|
|Dance & Tap|346:265|533:1446|566:1987|proposed /dance/|
|Modeling|350:565|533:1531|566:2002|proposed /modeling/|
|Our Work|347:281|533:1604|566:2022|/entertainment/ or /our-work/ with redirect|
|Services & Booking|347:362|533:1702|566:2044|/book/|
|Events & Press|350:623|533:1785|566:2059|/events/|
Tablet specimens: fashion 566:2096, cards 566:2126, modeling 566:2197, catalog 566:2211, form 566:2262, CTA 566:2310. Inspect current frames, especially edited podcast and events collages.
Shared: UI 268:4, sections 179:2, foundations 105:2, graphics 106:2, photos 157:2, dev handoff 319:2, home 268:2, interiors 268:3. Archive 221:1486 not source. Desktop nav 320:112, mobile 320:119, expanded 324:448, dropdowns 558:1571/1576, desktop footer 508:3681, mobile footer 513:1489, primary 251:133, secondary 251:135. CTA masters 361:562, 361:569, 361:576, 365:577, 365:583, 365:590, 508:3659. Preserve graphical CTAs.
Homepage section order (desktop / mobile): hero 508:3735 / 526:430; about 508:3750 / 526:442; work index 508:3761 / 526:452; music 508:3833 / 526:575; podcast 508:3873 / 526:617; fashion 508:3890 / 526:624; musical 508:3902 / 526:633; services 508:3926 / 526:654; follow 508:3950 / 526:685; CTA 508:4003 / 526:731; footer 508:4010 / 526:739.
## Assets
Board 580:2299: 50 unique raster originals, 14 selected crop variants, 23 identity/graphics exports. Names and source IDs appear on board. Inspect latest nested fills for missing assets. Export PNG originals and SVG vectors. Preserve alpha and individual collage layers; never flatten text or entire sections. Validate plural logo lettering, fashion cutouts and bread emblem transparency.
Key source nodes: home ALP05149 508:3740/526:433; About ALP05153 502:953 and portraits 330:19/21; texture 508:4003, 356:497, 358:4011; Moneytakers bg 358:4134, logo 358:4287, catalog 358:3705; fashion 358:3396, foreground 358:3404, bread 344:77, garment sections 350:488/350:524; podcast 411:551/mobile 533:1311; acting 450:537/poster 450:539; dance 491:577; modeling 511:1565; work collage 498:729; booking 507:1065; events 502:886; press 511:1624. Vector logo 321:4/40/76; PNG 302:73/75/77. Verify actual latest artwork.
Reuse exact existing public/photos, public/images/home, public/videos (nine MP4/poster pairs previously observed). Do not ship candidate alternatives. Export via Figma connector or request exact manual exports if unavailable. Record source node/hash, filename, dimensions, alpha, placement, rights/credit and final optimized path. WebP/AVIF widths 640/960/1280/1920 where source allows; no upscale. PNG lossless alpha as needed; true SVG vectors. Targets hero 150–300KB, gallery 40–120KB, textures 30–100KB; quality first. srcset/sizes, width/height, lazy below fold, high priority only LCP, video on demand. Verify exact crop, quality, alpha and decoding.
## Interaction and motion
Figma 575:110 buttons/forms; 575:190 navigation/filter/FAQ/media; 575:318 motion. Specifications, not functioning prototypes. Desktop dropdown click/keyboard, Escape/restored focus, aria-expanded; hover optional. Mobile menu own scroll, background lock, focus trap, safe areas, close on navigation. All launch routes accessible. Focus visible. Filters selected/reset/no results; FAQ real disclosure. Media ready/playing/loading/error/unavailable, no autoplay audio, verified media only. Booking required fields proposed name/email/inquiry type/project details, confirm owner intake needs. Error, pending, success only on confirmed receipt.
Timing: 120ms micro, 180ms hover, 240ms disclosure, 420ms section reveal, 600ms hero; cubic-bezier(.22,1,.36,1) entrance; ~12px offset, restrained opacity, 60ms stagger capped 180ms. No forced crop changes, scroll hijack, delayed essential content. Reduced motion removes nonessential entrances, stagger and smooth scroll.
