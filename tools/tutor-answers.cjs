// Fresh guest profile, only built-in content. All exercises run offline.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const answers = [
  [
    'Ich wohne in Berlin.',
    'Wann kommst du nach Hause?',
    'Lina lernt für den Test.',
    'Habt ihr heute Zeit?',
    'Wir sind gleich da.',
  ],
  [
    'Ich lege das Heft auf den Tisch.',
    'Das Heft liegt auf dem Tisch.',
    'Wir laufen in der Halle im Kreis.',
    'Wir gehen in die Halle hinein.',
  ],
  [
    'Der Zug kommt um acht Uhr an.',
    'Ich rufe dich nach der Schule an.',
    'Kannst du morgen früher aufstehen?',
    'Wir kaufen am Samstag ein.',
    'Bringst du den Ball mit?',
  ],
  [
    'Wir sind gestern nach Bonn gefahren.',
    'Was hast du gestern gelesen?',
    'Ich bin im Zug eingeschlafen.',
    'Mia hat den Bus verpasst.',
    'Ihr seid zu Hause geblieben.',
  ],
  ['Morgen habe ich frei.', 'weil es regnet', 'Ich weiß, dass du Zeit hast.', 'Danach kaufen wir ein.'],
  [
    'Wir warten auf den nächsten Bus.',
    'Er nimmt an einem Sprachkurs teil.',
    'Sie interessiert sich für moderne Kunst.',
    'Es hängt von deiner Entscheidung ab.',
    'Erinnerst du dich an unseren ersten Schultag?',
  ],
  [
    'Wenn ich mehr Zeit hätte, würde ich häufiger lesen.',
    'Könnten Sie mir bitte kurz helfen?',
    'Ohne euch wäre das unmöglich.',
    'An deiner Stelle würde ich nachfragen.',
  ],
  [
    'Der Ausschuss hat eine Entscheidung gefällt.',
    'Welche Maßnahmen sollten wir treffen?',
    'Diese Möglichkeit kommt für mich nicht in Betracht.',
    'Wir müssen die Folgen in Kauf nehmen.',
  ],
  [
    'Die Lehrerin wollte ihre Klasse zu mehr Eigeninitiative anregen.',
    'Die Tür war nur scheinbar verschlossen. In Wirklichkeit stand sie offen.',
    'Bitte geben Sie die Kernaussage sinngemäß wieder, ohne den Wortlaut zu übernehmen.',
    'Die beiden Modelle sind sich ähnlich, aber keineswegs identisch.',
  ],
]
;(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium' })
  try {
    const ctx = await b.newContext({
      hasTouch: true,
      isMobile: true,
      viewport: { width: 320, height: 568 },
      reducedMotion: 'reduce',
    })
    const p = await ctx.newPage()
    const errors = []
    p.on('pageerror', (e) => errors.push(String(e)))
    p.setDefaultTimeout(12000)
    await p.goto(process.argv[2] || 'http://127.0.0.1:4000/')
    await p.waitForFunction(() => navigator.serviceWorker.controller)
    await ctx.setOffline(true)
    await p.locator('.nav.tutor').click()
    const quiz = p.locator('.tutor-quiz:visible')
    const input = quiz.locator('input')
    const choose = (i) => p.locator('.tutor-topic').selectOption(String(i))
    const result = quiz.locator('.tutor-result strong')
    const next = () => quiz.locator('button[type="submit"]').click()
    const check = async (answer, correct = true) => {
      if (answer !== null) await input.fill(answer)
      await input.press('Enter')
      assert.equal(await result.innerText(), correct ? 'Засчитано' : 'Нужна практика', answer || 'keypad')
      assert(await quiz.evaluate((node) => node.scrollWidth <= node.clientWidth + 1))
    }
    // Test errors before advancing through the complete local curriculum.
    await check('Ich lege das Heft auf dem Tisch.', false)
    await choose(6)
    await check('hatte', false)
    await choose(0)
    await choose(6)
    await input.fill('hatte')
    await p.setViewportSize({ width: 320, height: 315 })
    await input.evaluate((n) => n.setSelectionRange(1, 2))
    const keys = quiz.locator('.tutor-letters')
    const insert = (letter) => keys.getByText(letter, { exact: true }).tap()
    await insert('ä')
    await p.waitForFunction(() => document.activeElement.selectionStart === 2)
    assert.equal(await input.inputValue(), 'hätte')
    await check(null)
    await p.setViewportSize({ width: 320, height: 568 })
    await next()
    await input.fill('')
    await keys.getByLabel('Заглавные буквы').tap()
    await insert('Ö')
    await insert('ß')
    assert.equal(await input.inputValue(), 'Öß')
    for (const [i, questions] of answers.entries()) {
      await choose(i)
      for (const answer of questions) {
        await check(answer)
        const example = await quiz.locator('.tutor-example b').innerText()
        assert(!example.includes('___'))
        if (i !== 4) assert.equal(example, answer)
        if (answer.endsWith('gefällt.')) {
          await quiz.locator('summary').click()
          assert.equal(await quiz.locator('details p').innerText(), 'getroffen')
        }
        await next()
      }
      await p.getByText('Верно ' + questions.length + ' из ' + questions.length, { exact: true }).waitFor()
    }
    assert.deepEqual(errors, [])
    console.log('40 answers across 9 lessons, incorrect case and umlaut, German keypad passed offline')
  } finally {
    await b.close()
  }
})()
