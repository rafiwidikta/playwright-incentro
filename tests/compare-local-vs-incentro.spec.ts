import { test, expect, Browser, Page } from '@playwright/test'
import * as fs from 'node:fs'
import * as path from 'node:path'

const VIEWPORT = { width: 1366, height: 900 }

const LOCAL_BASE = process.env.LOCAL_BASE_URL ?? 'http://localhost:3000'
const LIVE_BASE  = process.env.LIVE_BASE_URL  ?? 'https://www.incentro.com'
const LIVE_PATH  = process.env.LIVE_PATH      ?? '/en-NL'

const REFRESH_BASELINE =
  (process.env.REFRESH_BASELINE_FROM_LIVE ?? 'false').toLowerCase() === 'true'

const MAX_DIFF_RATIO = Number(process.env.MAX_DIFF_RATIO ?? 0.001)

type Target =
  | { key: 'full'; name: string; type: 'full' }
  | { key: 'navbar'|'hero'|'cases'|'insights'|'partners'|'contact'|'footer'; name: string; type: 'element' }

const TARGETS: Target[] = [
  { key: 'full',     name: 'fullpage',    type: 'full' },
  { key: 'navbar',   name: 'navbar',      type: 'element' },
  { key: 'hero',     name: 'section-1',   type: 'element' },
  { key: 'cases',    name: 'section-4',   type: 'element' },
  { key: 'insights', name: 'section-5',   type: 'element' },
  { key: 'partners', name: 'section-6',   type: 'element' },
  { key: 'contact',  name: 'section-7',   type: 'element' },
  { key: 'footer',   name: 'footer',      type: 'element' },
]

async function newCtx(browser: Browser, baseURL: string) {
  return await browser.newContext({ baseURL, viewport: VIEWPORT })
}

async function openAndSettle(page: Page, url: string) {
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.waitForLoadState('networkidle').catch(() => {})
  await page.addStyleTag({ content: `
    *,*::before,*::after { animation: none !important; transition: none !important; caret-color: transparent !important; }
  `})
  await page.evaluate(() => window.scrollTo(0, 0))
}

async function dismissCookies(page: Page) {
  const btns = [
    page.getByRole('button', { name: /no thanks/i }),
    page.getByRole('button', { name: /reject/i }),
    page.getByRole('button', { name: /decline/i }),
    page.getByRole('button', { name: /accept/i }),
  ]
  for (const b of btns) {
    try { if (await b.isVisible({ timeout: 800 })) await b.click().catch(() => {}) } catch {}
  }
}

function sectionLocator(page: Page, key: string) {
  switch (key) {
    case 'navbar':   return page.getByRole('banner').or(page.locator('header')).first()
    case 'hero':     return page.locator('section').first()
    case 'cases':    return page.locator('section').filter({ has: page.getByRole('heading', { name: /cases we love talking about/i }) }).first()
    case 'insights': return page.locator('section').filter({ has: page.locator('.font-crater', { hasText: /^insights$/i }) }).first()
    case 'partners': return page.locator('section').filter({ has: page.getByRole('heading', { name: /with these partners/i }) }).first()
    case 'contact':  return page.locator('section:has(.form-holder)').first()
    case 'footer':   return page.getByRole('contentinfo')
    default:         return page.locator('body')
  }
}

async function captureLiveBaselineIfNeeded(
  t: Target,
  pLive: Page,
  snapshotName: string,
  snapshotPath: string
) {
  if (!REFRESH_BASELINE && fs.existsSync(snapshotPath)) return
  fs.mkdirSync(path.dirname(snapshotPath), { recursive: true })

  if (t.type === 'full') {
    const buf = await pLive.screenshot({ fullPage: true, type: 'png' })
    fs.writeFileSync(snapshotPath, buf)
  } else {
    const loc = sectionLocator(pLive, t.key)
    await loc.scrollIntoViewIfNeeded()
    await loc.waitFor({ state: 'visible', timeout: 5000 })
    const buf = await loc.screenshot({ type: 'png' })
    fs.writeFileSync(snapshotPath, buf)
  }
}

test.describe('Design compare: Local vs incentro.com (no pngjs/jimp)', () => {
  test('Generate diffs via toHaveScreenshot (baseline dari live)', async ({ browser }) => {
    // Contexts
    const ctxLocal = await newCtx(browser, LOCAL_BASE)
    const ctxLive  = await newCtx(browser, LIVE_BASE)
    const pLocal = await ctxLocal.newPage()
    const pLive  = await ctxLive.newPage()

    await openAndSettle(pLocal, '/')
    await openAndSettle(pLive,  LIVE_PATH)

    await dismissCookies(pLocal)
    await dismissCookies(pLive)

    for (const t of TARGETS) {
      const file = `${t.name}.png`
      const baselinePath = test.info().snapshotPath(file)

      await captureLiveBaselineIfNeeded(t, pLive, file, baselinePath)

      const options = { animations: 'disabled' as const, caret: 'hide' as const, maxDiffPixelRatio: MAX_DIFF_RATIO }
      if (t.type === 'full') {
        await expect(pLocal).toHaveScreenshot(file, { ...options, fullPage: true })
      } else {
        const loc = sectionLocator(pLocal, (t as Extract<Target, {type: 'element'}>).key)
        await loc.scrollIntoViewIfNeeded()
        await loc.waitFor({ state: 'visible', timeout: 5000 })
        await expect(loc).toHaveScreenshot(file, options)
      }
    }

    await ctxLocal.close()
    await ctxLive.close()
  })
})
