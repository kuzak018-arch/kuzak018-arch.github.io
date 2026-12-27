// Run from the site root with an unpacked previous release as the argument.
const { chromium } = require('playwright')
const { createServer } = require('node:http')
const { readFile } = require('node:fs/promises')
const { resolve, extname, sep } = require('node:path')
const assert = require('node:assert/strict')
const types = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
}
let root = resolve(process.argv[2])
const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost').pathname
  const path = resolve(root, '.' + (url === '/' ? '/index.html' : url))
  try {
    if (!path.startsWith(root + sep)) throw Error()
    const content = await readFile(path)
    res.writeHead(200, {
      'Content-Type': types[extname(path)] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    })
    res.end(content)
  } catch {
    res.writeHead(404)
    res.end()
  }
})
;(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium' })
  try {
    await new Promise((done) => server.listen(0, '127.0.0.1', done))
    const ctx = await b.newContext({ hasTouch: true, isMobile: true, viewport: { width: 360, height: 720 } })
    const p = await ctx.newPage()
    const errors = []
    p.on('pageerror', (e) => errors.push(String(e)))
    p.setDefaultTimeout(7500)
    const click = (s) => p.getByText(s, { exact: true }).first().click()
    await p.goto('http://127.0.0.1:' + server.address().port)
    await p.waitForFunction(() => navigator.serviceWorker.controller)
    await click('Начать обучение')
    await click('Показать ответ')
    await p.locator('.ratings .btn:nth-child(3)').click()
    await p.getByText('2 из 12').waitFor()
    await p.locator('.nav.add').click()
    const field = p.getByPlaceholder(/Слово или фраза/)
    await field.fill('Wolkenzug')
    await field.press('Enter')
    await p.locator('.sheet').waitFor({ state: 'hidden' })
    root = process.cwd()
    await p.evaluate(async () => {
      const reg = await navigator.serviceWorker.ready
      window.upgraded = false
      navigator.serviceWorker.oncontrollerchange = () => {
        window.upgraded = true
      }
      await reg.update()
    })
    await p.waitForFunction(() => window.upgraded)
    await ctx.setOffline(true)
    await p.reload()
    await p.locator('.quick-panel').waitFor()
    await click('Продолжить')
    await p.getByText('2 из 12').waitFor()
    await p.locator('.nav.dictionary').click()
    await p.getByText('Wolkenzug', { exact: true }).first().waitFor()
    await p.locator('.nav.tutor').click()
    await p.locator('.tutor-layout').waitFor()
    // A stale Tutor chunk renders the same layout but rejects the full sentence.
    const quiz = p.locator('.tutor-quiz:visible')
    await quiz.getByRole('group', { name: 'Немецкие буквы' }).waitFor()
    await quiz.locator('input').fill('Ich lege das Heft auf den Tisch.')
    await quiz.locator('input').press('Enter')
    await quiz.getByText('Засчитано', { exact: true }).waitFor()
    assert.deepEqual(errors, [])
    console.log('Offline upgrade preserved custom word and session, loaded tutor')
  } finally {
    await b.close()
    server.close()
  }
})()
