// Use a new profile and only the built-in sample words.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium' })
  try {
    const context = await browser.newContext({
      hasTouch: true,
      isMobile: true,
      viewport: { width: 320, height: 568 },
    })
    const p = await context.newPage()
    const errors = []
    p.on('pageerror', (e) => errors.push(String(e)))
    p.setDefaultTimeout(12000)
    const click = (label) => p.getByText(label, { exact: true }).first().click()
    const hidden = () => p.locator('.sheet').waitFor({ state: 'hidden' })
    const resume = async () => {
      await p.reload()
      await click('Продолжить')
      await p.getByText('1 из 12').waitFor()
    }
    await p.goto('http://127.0.0.1:4000')
    await p.waitForFunction(() => navigator.serviceWorker.controller)
    await context.setOffline(true)
    await click('Карточки')
    await p.locator('.study').waitFor()
    await p.locator('.nav.dictionary').click()
    const search = p.getByPlaceholder('Найти слово')
    await search.fill('Abenteuer')
    assert.equal(await search.evaluate((e) => getComputedStyle(e).outlineStyle), 'solid')
    await search.dispatchEvent('keydown', { key: 'Enter', isComposing: true })
    assert(await search.evaluate((e) => e === document.activeElement))
    await search.press('Enter')
    await click('В архив')
    await hidden()
    await resume()
    await click('Открыть карточку')
    await click('Вернуть')
    await hidden()
    await p.locator('.practice-card').waitFor()
    await p.locator('.nav.dictionary').click()
    await p.locator('.entry-content').first().click()
    await click('Изменить')
    const translation = p.getByLabel('Перевод', { exact: true })
    const original = await translation.inputValue()
    assert(original)
    await translation.fill('')
    await click('Сохранить изменения')
    await hidden()
    await resume()
    await p.locator('.practice-unavailable .primary').click()
    await translation.fill(original)
    await click('Сохранить изменения')
    await hidden()
    await click('Показать ответ')
    await p.locator('.ratings .btn:nth-child(3)').click()
    await p.getByText('2 из 12').waitFor()
    await p.reload()
    await click('Продолжить')
    await p.getByText('2 из 12').waitFor()
    assert.equal(
      await p.evaluate(async () => {
        const { j: db } = await import('/assets/index-DW00zF2_.js')
        return db.reviews.count()
      }),
      1,
    )
    assert.deepEqual(errors, [])
    console.log('Offline archive recovery, translation repair, keyboard and single review passed')
  } finally {
    await browser.close()
  }
})()
