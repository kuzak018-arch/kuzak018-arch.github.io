const { chromium } = require('playwright')
const assert = require('node:assert/strict')
;(async () => {
  let b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium' })
  try {
    const ctx = await b.newContext({
      isMobile: true,
      hasTouch: true,
      viewport: { width: 360, height: 720 },
      serviceWorkers: 'block',
    })
    const p = await ctx.newPage()
    p.setDefaultTimeout(10000)
    const errors = []
    p.on('pageerror', (e) => {
      errors.push(e.message)
      console.log(String(e))
    })
    await p.goto('http://127.0.0.1:4000/')
    const click = async (title) =>
      p.getByText(title, { exact: true }).filter({ visible: true }).first().click()
    const shot = async (n) => p.screenshot({ path: '/tmp/tutor-' + n + '.png' })
    const visible = (s) =>
      p.locator('.tutor-layout>section:visible').getByText(s, { exact: true }).first().waitFor()
    const input = p.locator('.tutor-quiz:visible input')
    await p.locator('nav .tutor').click()
    await p.locator('.tutor-topic').waitFor()
    await p.waitForTimeout(500)
    console.log(await p.locator('.tutor-topic option').allTextContents())
    for (const width of [320, 390, 430, 768, 1280, 360]) {
      await p.setViewportSize({ width, height: 780 })
      await shot('start-' + width)
      const over = await p.evaluate(() =>
        Array.from(document.querySelectorAll('main,.tutor,.tutor-layout,.tutor .btn,.tutor-tabs'))
          .filter((el) => el.clientWidth > 0 && el.scrollWidth - el.clientWidth > 3)
          .map((el) => el.className),
      )
      assert.deepEqual(over, [])
    }
    await input.fill('der')
    await click('Похожие слова')
    await input.fill('weiß')
    await click('Проверить')
    await visible('Засчитано')
    await click('Мини-урок')
    assert.equal(await input.inputValue(), 'der')
    await click('Проверить')
    await visible('Нужна практика')
    await shot('feedback')
    await click('Дальше')
    for (const answer of ['dem', 'der', 'die']) {
      await input.fill(answer)
      await click('Проверить')
      await visible('Засчитано')
      if (answer !== 'die') await click('Дальше')
    }
    await click('Итог')
    await visible('Верно 3 из 4')
    await shot('summary')
    await click('Повторить ошибки · 1')
    await visible('Задание 1 из 1')
    await input.fill('den')
    await click('Проверить')
    await click('Итог')
    await visible('Верно 1 из 1')
    await click('Следующая тема')
    await visible('Der Zug kommt um acht Uhr ___. (ankommen)')
    await click('Подсказка')
    await click('Показать ответ')
    await visible('Разберём пример')
    await click('Дальше')
    await click('Истории')
    await click('Schule')
    await visible('Открыть карточку')
    await input.fill('Sie wartet vor der Schule.')
    await click('Проверить')
    await visible('Засчитано')
    await p.getByLabel('История', { exact: true }).selectOption('ticket')
    await visible('Wann bemerkte Nora das Problem?')
    await click('Диалоги')
    for (const msg of ['Im Park', 'Um drei']) {
      await p.getByLabel('Реплика').fill(msg)
      await p.getByLabel('Ответить', { exact: true }).click()
    }
    await click('Следующая тема')
    await visible('Hast du eine Frage zur Aufgabe?')
    await click('Мини-урок')
    for (const [level, title] of Object.entries({
      A1: 'Präsens',
      A2: 'Akkusativ',
      B1: 'Порядок',
      B2: 'Konjunktiv',
      C1: 'Устойчивые',
      C2: 'Нюансы',
    })) {
      await p.locator('#tutor-level').selectOption(level)
      await p.waitForFunction(
        (title) => document.querySelector('.tutor-topic').selectedOptions[0].text.includes(title),
        title,
      )
    }
    assert.deepEqual(errors, [])
    console.log('Tutoring all checks passed')
  } finally {
    await b.close()
  }
})()
