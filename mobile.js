// Adapt to keyboards that resize only the visual viewport (especially Safari).
const viewport = window.visualViewport
const root = document.documentElement
const phone = matchMedia('(max-width:900px), (pointer:coarse) and (max-height:520px) and (max-width:1024px)')
let frame, lastField, lastHeight
let width = innerWidth
let fullHeight = innerHeight
function layout() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    const field = document.activeElement
    const active = field?.closest('.sheet') || field?.closest('main')
    const editing =
      active && phone.matches && field?.matches('input:not([type=checkbox],[type=radio]), textarea')
    // Android resizes the layout viewport, iOS resizes the visual viewport.
    // Keep navigation available when the keyboard is dismissed without blurring.
    if (!editing || width !== innerWidth) fullHeight = innerHeight
    width = innerWidth
    fullHeight = Math.max(fullHeight, innerHeight)
    const height = viewport?.height ?? innerHeight
    const keyboard = editing && (!viewport || viewport.scale === 1) && fullHeight - height > 100
    root.toggleAttribute('data-typing', !!keyboard)
    const adjust = editing && (field !== lastField || height !== lastHeight)
    lastField = field
    lastHeight = height
    if (!viewport || !phone.matches || viewport.scale !== 1) {
      for (const prop of ['--visible-height', '--visible-top', '--keyboard-gap'])
        root.style.removeProperty(prop)
      return
    }
    const gap = Math.max(0, innerHeight - viewport.height - viewport.offsetTop)
    root.style.setProperty('--visible-height', viewport.height + 'px')
    root.style.setProperty('--visible-top', viewport.offsetTop + 'px')
    root.style.setProperty('--keyboard-gap', gap + 'px')
    if (adjust) {
      const box = field.getBoundingClientRect()
      if (box.bottom > viewport.offsetTop + viewport.height - 65 || box.top < viewport.offsetTop + 65)
        field.scrollIntoView({ block: 'center', behavior: 'instant' })
    }
  })
}
for (const event of ['resize', 'scroll']) viewport?.addEventListener(event, layout)
for (const event of ['focusin', 'focusout', 'resize', 'pageshow']) window.addEventListener(event, layout)
layout()

// The phone page scrolls independently of the persistent navigation.
let previous = ''
new MutationObserver(() => {
  if (!phone.matches) return
  const main = document.querySelector('main')
  const page = main?.querySelector('h1')?.textContent
  const number = main?.querySelector('.study progress')?.value
  const key = page + ':' + number
  if (main && previous !== key) {
    previous = key
    main.scrollTop = 0
  }
}).observe(document.getElementById('root'), {
  subtree: true,
  childList: true,
  characterData: true,
  attributes: true,
  attributeFilter: ['value'],
})
document.addEventListener('click', (event) => {
  if (phone.matches && event.target.closest('nav .selected'))
    document.querySelector('main')?.scrollTo({ top: 0 })
})
