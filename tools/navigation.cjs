const { chromium } = require('playwright')
const assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium' })
  try {
    const p = await b.newPage({
      isMobile: true,
      hasTouch: true,
      viewport: { width: 360, height: 720 },
      serviceWorkers: 'block',
    })
    p.setDefaultTimeout(7500)
    const errors = []
    p.on('pageerror', (err) => errors.push(String(err)))
    await p.goto('http://127.0.0.1:4000')
    await p.locator('.quick-card input').fill('das Abenteuer')
    await p.locator('.quick-card input').press('Enter')
    await p.locator('.quick-answer .accent').waitFor()
    await p.getByText('Ещё раз', { exact: true }).click()
    assert.equal(await p.locator('.quick-card input').inputValue(), '')
    await p.locator('.quick-card button[type=submit]').click()
    await p.locator('.quick-answer button').click()
    const sheet = p.locator('.sheet')
    await sheet.waitFor()
    await p.goBack()
    await sheet.waitFor({ state: 'hidden' })
    await p.locator('.nav.dictionary').click()
    const search = p.getByPlaceholder('Найти слово')
    await search.fill('Haus')
    await p.setViewportSize({ width: 360, height: 420 })
    await p.locator('aside').waitFor({ state: 'hidden' })
    await p.setViewportSize({ width: 360, height: 720 })
    await p.locator('aside').waitFor()
    await p.locator('.nav.add').click()
    const field = p.getByPlaceholder('Слово или фраза')
    await field.fill('Wir sprechen Deutsch')
    const back = async (accept) => {
      const dialog = p.waitForEvent('dialog').then(async (d) => {
        assert.match(d.message(), /без сохранения/)
        if (accept) await d.accept()
        else await d.dismiss()
      })
      await Promise.all([dialog, p.goBack()])
    }
    await back(false)
    assert.equal(await field.inputValue(), 'Wir sprechen Deutsch')
    await back(true)
    await sheet.waitFor({ state: 'hidden' })
    assert.equal(await search.inputValue(), 'Haus')
    await p.goBack()
    await p.locator('.hero').waitFor()
    await p.goForward()
    await search.waitFor()
    assert.deepEqual(errors, [])
    console.log('Warm-up, keyboard, Back/Forward and unsaved draft passed')
  } finally {
    await b.close()
  }
})()
