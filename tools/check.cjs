const { chromium } = require('playwright')
;(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium' })
  try {
    const ctx = await b.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
    const p = await ctx.newPage()
    p.setDefaultTimeout(10000)
    p.on('pageerror', (e) => {
      throw e
    })
    const shot = async (n) => {
      await p.waitForTimeout(600)
      await p.screenshot({ path: '/tmp/' + n + '.png' })
      const errors = await p.evaluate(() =>
        Array.from(document.querySelectorAll('main, .sheet, .nav, .btn, header, .entry, .mode'))
          .filter((x) => x.scrollWidth > x.clientWidth + 2 && x.clientWidth)
          .map((x) => x.className),
      )
      if (errors.length) throw Error(n + ' overflow: ' + errors.join(', '))
    }
    const click = async (s) => p.locator(s).first().click()
    const t = (s) => p.getByText(s, { exact: true }).first().click()
    await p.goto(process.argv[2] || 'http://127.0.0.1:4000')
    await p.locator('.hero').waitFor()
    await p.evaluate(async () => {
      await navigator.serviceWorker.ready
    })
    for (const width of [390, 320, 360, 430, 768, 1280]) {
      await p.setViewportSize({ width, height: width === 320 ? 568 : 844 })
      await shot('home' + width)
    }
    await p.setViewportSize({ width: 360, height: 720 })
    await t('Начать обучение')
    await t('Показать ответ')
    await shot('answer')
    await click('.ratings .btn:nth-child(3)')
    await p.getByText('2 из 12').waitFor()
    await click('.nav.dictionary')
    await shot('dict')
    await click('.nav.add')
    await p.getByPlaceholder(/Слово или фраза/).fill('entschieden')
    await p.setViewportSize({ width: 360, height: 420 })
    await shot('typing')
    await p.keyboard.press('Enter')
    await p.locator('.sheet').waitFor({ state: 'hidden' })
    await p.setViewportSize({ width: 360, height: 720 })
    await shot('saved')
    await click('.nav.tutor')
    await shot('tutor')
    await click('.nav.learn')
    await p.locator('.section-title .link').last().click()
    await shot('stats')
    await ctx.setOffline(true)
    await p.reload()
    await t('Продолжить')
    await p.getByText('2 из 12').waitFor()
    console.log(
      'Offline resume OK',
      await p.evaluate(() => getComputedStyle(document.querySelector('aside')).position),
    )
  } finally {
    await b.close()
  }
})()
