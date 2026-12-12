/**
 * Playing a cave in a real browser, the way a child plays one.
 *
 * `cave-shot.mjs` takes pictures of a cave standing still. This one holds
 * right and taps jump — which is most of what anybody does with a platformer
 * they have not worked out yet — and photographs the run.
 *
 * It exists because of the gap on level ten. The solver said that level could
 * be finished and it was right; a nine-year-old said the jump was impossible
 * and he was also right. The route the solver had found went *jump with
 * nothing held, then press right two frames later*, and holding right and
 * jumping died every time, from every spot on the ledge. `levels.test.ts`
 * now searches for routes a thumb can actually play, and this watches one
 * happen.
 *
 *   CAVE=10 node scripts/cave-play.mjs
 */
import { chromium } from 'playwright'
import { chromiumAt } from './browser.mjs'
import { mkdirSync } from 'node:fs'
mkdirSync('/tmp/cave-play', { recursive: true })

const browser = await chromium.launch({
  ...chromiumAt(),
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 900, height: 620 }, deviceScaleFactor: 2 })
const problems = []
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`))
page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`) })

const CAVE = process.env.CAVE ?? '10'
const SITE = process.argv[2] ?? 'http://127.0.0.1:4173/'
await page.goto(`${SITE}${SITE.includes('?') ? '&' : '?'}cave=${CAVE}`, { waitUntil: 'networkidle' })
await page.waitForTimeout(700)
await page.getByRole('button', { name: /the caves/i }).first().click()
await page.waitForTimeout(500)
for (let i = 0; i < 3; i++) {
  const skip = page.getByRole('button', { name: /skip/i })
  if (await skip.count()) { await skip.first().click(); await page.waitForTimeout(600) }
}
await page.waitForTimeout(600)
await page.screenshot({ path: '/tmp/cave-play/start.png' })

/** What the screen says, so the script can tell alive from dead. */
const bar = async () =>
  (await page.locator('p.font-mono, span.font-mono').allTextContents()).join(' | ').replace(/\s+/g, ' ')
console.log('at the start:', (await bar()).slice(0, 90))

/*
 * Getting the camera down to the gap so there is a picture of it.
 *
 * Not a replay of the solver's route: a tenth of a second of drift over five
 * seconds of real-time keystrokes is wider than the gap, and the first go at
 * this died halfway. So instead he holds right and taps jump, which is what
 * the gap is reached by anyway, and the script photographs every third of a
 * second and keeps whichever frame has the two ledges in it.
 */
await page.evaluate(() => {
  const fire = (type, key) =>
    window.dispatchEvent(new KeyboardEvent(type, { key, bubbles: true }))
  fire('keydown', 'ArrowRight')
  let on = false
  const tick = setInterval(() => {
    on = !on
    fire(on ? 'keydown' : 'keyup', 'ArrowUp')
  }, 110)
  setTimeout(() => clearInterval(tick), 12000)
})
for (let shot = 0; shot < 24; shot++) {
  await page.waitForTimeout(330)
  await page.screenshot({ path: `/tmp/cave-play/run-${String(shot).padStart(2, '0')}.png` })
}
/*
 * Whether this particular run got through is not the point and is not
 * asserted: tapping a key on a wall clock against a game on a frame clock
 * lands differently every time. The gate is `levels.test.ts`, which searches
 * the level properly. This is here to be looked at.
 */
const ended = (await bar()).slice(0, 110)
console.log('where it got to:', ended || '(mid-run)')
console.log(`pictures in /tmp/cave-play/`)

if (problems.length === 0) console.log(`CAVE ${CAVE}: nothing thrown`)
else for (const p of problems.slice(0, 6)) console.log(p)
await browser.close()
