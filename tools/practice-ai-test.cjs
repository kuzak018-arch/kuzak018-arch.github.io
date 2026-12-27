const { chromium } = require('playwright')
const assert = require('node:assert')
;(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium' })
  try {
    const ctx = await b.newContext({ serviceWorkers: 'block', viewport: { width: 1366, height: 768 } })
    const p = await ctx.newPage()
    p.setDefaultTimeout(10000)
    p.on('pageerror', (e) => {
      throw e
    })
    await ctx.route('**/*', (r) =>
      r.request().url().startsWith('http://127.0.0.1:4000/') ? r.continue() : r.abort(),
    )
    const t = (s) => p.getByText(s, { exact: true }).first().click()
    const seen = (s) => p.getByText(s, { exact: true }).first().waitFor()
    p.on('dialog', (d) => d.accept())
    await p.goto('http://127.0.0.1:4000')
    await p.locator('.hero').waitFor()
    await p.evaluate(async () => {
      const { b: ai } = await import('/assets/index-DW00zF2_.js')
      Object.defineProperty(ai, 'enabled', { value: true })
      ai.run = async (task, input, signal) =>
        new Promise((resolve, reject) =>
          signal.addEventListener('abort', () => reject(Error('test canceled'))),
        )
    })
    await t('Все режимы')
    await t('Предложения')
    await p.locator('input').fill('Ich mag Abenteuer.')
    await t('Проверить')
    await t('Отменить проверку')
    await p.waitForTimeout(500)
    await t('Оценить самостоятельно')
    await t('Отметить ошибку')
    assert.equal(await p.locator('.ratings button:disabled').count(), 3)
    await p.evaluate(async () => {
      const { b: ai } = await import('/assets/index-DW00zF2_.js')
      ai.run = async () => ({ kind: 'correct', explanation: 'Тестовый ответ' })
    })
    await t('Проверить с ИИ')
    await seen('Тестовый ответ')
    assert.equal(await p.locator('.ratings button:disabled').count(), 0)
    await p.keyboard.press('2')
    await seen('2 из 8')
    console.log('Practice AI mock pass')
  } finally {
    await b.close()
  }
})()
