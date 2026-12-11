#!/usr/bin/env node
// Behaviour test of the /book/ inquiry form in the built site (dist/).
// The form has no backend: it must validate, then prepare a mailto: link to the
// recipient configured in src/data/booking.ts, and never claim anything was sent.
// Run after `npm run build` (same BASE_PATH as the build).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const dist = path.resolve('dist');
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const config = await readFile('src/data/booking.ts', 'utf8');
const recipient = config.match(/bookingRecipient\s*=\s*'([^']+)'/)?.[1];
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };

const server = createServer(async (req, res) => {
  const fullPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (base && !fullPath.startsWith(base)) return res.writeHead(404).end();
  const urlPath = fullPath.slice(base.length) || '/';
  for (const candidate of [urlPath, path.join(urlPath, 'index.html')]) {
    const file = path.join(dist, candidate);
    try {
      if ((await stat(file)).isFile()) {
        res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
        return res.end(await readFile(file));
      }
    } catch {
      // next candidate
    }
  }
  res.writeHead(404).end();
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}${base}`;

const problems = [];
const ok = (cond, msg) => {
  if (!cond) problems.push(msg);
};

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : undefined,
);
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const consoleErrors = [];
page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
page.on('pageerror', (e) => consoleErrors.push(String(e)));
// Any real network submission is a failure: the form must not POST or fetch anything.
const submissions = [];
page.on('request', (r) => ['POST', 'PUT', 'PATCH'].includes(r.method()) && submissions.push(r.url()));

await page.goto(`${origin}/book/`, { waitUntil: 'networkidle' });
ok(Boolean(recipient), 'the booking recipient was not found in src/data/booking.ts');

// 1. Empty submit: every required field is flagged, nothing is prepared.
await page.click('.bform__submit');
for (const id of ['name', 'email', 'type', 'details', 'consent']) {
  const invalid = await page.getAttribute(`[name="${id}"]`, 'aria-invalid');
  ok(invalid === 'true', `empty submit: ${id} is not marked invalid`);
  ok((await page.textContent(`#e-${id}`))?.trim(), `empty submit: ${id} has no error text`);
}
ok(
  await page.evaluate(() => document.activeElement?.getAttribute('name') === 'name'),
  'empty submit: focus did not move to the first invalid field',
);
ok((await page.getAttribute('#bstatus', 'role')) === 'alert', 'empty submit: the status region is not an alert');
ok(
  await page.isHidden('#bstatus-body'),
  'empty submit: the email instructions are shown although nothing was prepared',
);

// 2. A bad email address is rejected; optional fields are not required.
await page.fill('[name="name"]', 'Pat Example');
await page.fill('[name="email"]', 'not-an-email');
await page.selectOption('[name="type"]', 'hosting');
await page.fill('[name="details"]', 'A & B + C #1 100% "quoted"\nSecond line é ✓');
await page.check('[name="consent"]');
await page.click('.bform__submit');
ok((await page.getAttribute('[name="email"]', 'aria-invalid')) === 'true', 'invalid email was accepted');
ok(await page.isHidden('#bstatus-body'), 'invalid email: instructions shown');

// 3. Valid submit: a correctly encoded mailto: link to the configured recipient.
await page.fill('[name="email"]', 'pat@example.com');
await page.fill('[name="organization"]', 'Example Co');
await page.fill('[name="date"]', 'June 2027');
await page.click('.bform__submit');
const href = await page.getAttribute('#bstatus-open', 'href');
ok(href?.startsWith(`mailto:${recipient}?subject=`), `mailto does not address ${recipient}: ${href}`);
const url = new URL(href.replace('mailto:', 'http://x/'));
const subject = url.searchParams.get('subject');
const body = url.searchParams.get('body');
ok(subject === 'Booking inquiry: Hosting or appearance (Pat Example)', `unexpected subject: ${subject}`);
for (const expect of [
  'Name: Pat Example',
  'Email: pat@example.com',
  'Organization: Example Co',
  'Inquiry type: Hosting or appearance',
  'Event / project date: June 2027',
  'A & B + C #1 100% "quoted"',
  'Second line é ✓',
  'Contact consent: I agree to be contacted about this inquiry.',
]) {
  ok(body?.includes(expect), `body is missing "${expect}"`);
}
ok(!/\nPhone:|\nLocation:|\nEstimated budget:/.test(body ?? ''), 'empty optional fields were included');
ok(/\r\n/.test(body ?? ''), 'body does not use CRLF line breaks');
ok(!/it[\u2019']?s true entertainments\b/i.test(body ?? ''), 'the email body uses the plural company name');
ok(!href.includes(' ') && !/[\r\n]/.test(href), 'the link is not percent-encoded');
ok(await page.isVisible('#bstatus-body'), 'valid submit: the email instructions are not shown');
ok((await page.getAttribute('#bstatus', 'role')) === 'status', 'valid submit: the status region is not a status');
const statusText = (await page.textContent('#bstatus'))?.replace(/\s+/g, ' ') ?? '';
ok(/Nothing has been sent yet/i.test(statusText), 'the page does not say nothing has been sent');
ok(
  !/thank you|successfully|was sent|has been submitted|we.?ll be in touch/i.test(statusText),
  `a success message appeared: ${statusText}`,
);
ok(page.url().includes('/book/'), 'the page navigated away');
ok((await page.inputValue('#bstatus-text')).includes('Name: Pat Example'), 'the copy box does not hold the inquiry');

// 4. A very long message is shortened to a safe link length and says so.
await page.fill('[name="details"]', 'Long message. '.repeat(400));
await page.click('.bform__submit');
const longHref = await page.getAttribute('#bstatus-open', 'href');
ok(longHref.length <= 1900, `long mailto is ${longHref.length} characters`);
ok(await page.isVisible('#bstatus-short'), 'a shortened message is not flagged');
ok((await page.inputValue('#bstatus-text')).length > 5000, 'the copy box lost the full text');

// 5. ?type= preselects the inquiry type; unknown values are ignored.
await page.goto(`${origin}/book/?type=press`, { waitUntil: 'networkidle' });
ok((await page.inputValue('[name="type"]')) === 'press', '?type=press did not preselect');
await page.goto(`${origin}/book/?type=bogus`, { waitUntil: 'networkidle' });
ok((await page.inputValue('[name="type"]')) === '', '?type=bogus was not ignored');

// 6. The public business contact is separate from the private recipient.
const guide = (await page.textContent('.binq__guide')) ?? '';
ok(guide.includes('Itstrueentertaiment@gmail.com'), 'the public business email is missing beside the form');
ok(!guide.includes(recipient), 'the private booking recipient is shown in the public contact block');

// 6b. Keyboard only: Tab order follows the visual order, every control shows a focus indicator,
// the select, the checkbox and the submit button work from the keyboard.
await page.goto(`${origin}/book/`, { waitUntil: 'networkidle' });
const order = ['name', 'email', 'organization', 'phone', 'type', 'date', 'location', 'budget', 'details', 'consent'];
await page.focus('[name="name"]');
for (let i = 0; i < order.length; i++) {
  const here = await page.evaluate(() => document.activeElement?.getAttribute('name'));
  ok(here === order[i], `keyboard order: expected ${order[i]}, focus is on ${here}`);
  const ring = await page.evaluate(() => {
    const cs = getComputedStyle(document.activeElement);
    return parseFloat(cs.outlineWidth) > 0 && cs.outlineStyle !== 'none';
  });
  ok(ring, `no visible focus indicator on ${order[i]}`);
  if (order[i] === 'name') await page.keyboard.type('Key Board');
  if (order[i] === 'email') await page.keyboard.type('key@example.com');
  if (order[i] === 'type') await page.keyboard.press('ArrowDown');
  if (order[i] === 'details') await page.keyboard.type('Keyboard-only inquiry.');
  if (order[i] === 'consent') await page.keyboard.press('Space');
  await page.keyboard.press('Tab');
}
const onSubmit = await page.evaluate(() => document.activeElement?.classList.contains('bform__submit'));
ok(onSubmit, 'keyboard order: the submit button does not follow the consent checkbox');
ok(await page.isChecked('[name="consent"]'), 'Space did not tick the consent checkbox');
ok((await page.inputValue('[name="type"]')) !== '', 'the arrow keys did not choose an inquiry type');
await page.keyboard.press('Enter');
ok(await page.isVisible('#bstatus-body'), 'keyboard submit: the email instructions are not shown');
ok(
  await page.evaluate(() => document.activeElement?.id === 'bstatus'),
  'keyboard submit: focus did not move to the status panel',
);
// Escape-free recovery: an error submit returns focus to the first invalid field.
await page.goto(`${origin}/book/`, { waitUntil: 'networkidle' });
await page.focus('.bform__submit');
await page.keyboard.press('Enter');
ok(
  await page.evaluate(() => document.activeElement?.getAttribute('name') === 'name'),
  'keyboard error: focus did not return to the first invalid field',
);

// 7. Phone width: no horizontal scroll, fields stack in one column.
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(`${origin}/book/`, { waitUntil: 'networkidle' });
ok(
  (await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0,
  'horizontal scroll at 390',
);
const xs = await page.$$eval('.bfield', (els) => [
  ...new Set(els.map((e) => Math.round(e.getBoundingClientRect().left))),
]);
ok(xs.length === 1, `fields are not in one column at 390: ${xs}`);

ok(submissions.length === 0, `the form sent network requests: ${submissions.join(', ')}`);
ok(consoleErrors.length === 0, `console errors: ${consoleErrors.join(' | ')}`);

await browser.close();
server.close();
if (problems.length) {
  console.error(`check:booking: ${problems.length} problem(s)\n - ${problems.join('\n - ')}`);
  process.exit(1);
}
console.log(`check:booking: ok (recipient ${recipient}, encoded mailto, validation, keyboard flow, no submission)`);
