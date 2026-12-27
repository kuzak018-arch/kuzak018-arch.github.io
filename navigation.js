// History stores routes only. Drafts and dictionary entries stay in the app.
export function navigation(store, pages) {
  let restoring = false
  const route = (page, sheet = false) => ({ wort: 1, page, sheet })
  const push = (state) => history.pushState(state, '')
  const first = store.getState()
  history.replaceState(route(first.page), '')
  if (first.modal) push(route(first.page, true))
  store.subscribe((state, last) => {
    if (restoring) return
    if (state.page !== last.page) {
      // A link in a sheet replaces that sheet, leaving its parent underneath.
      if (last.modal) history.replaceState(route(state.page), '')
      else push(route(state.page))
    }
    if (state.modal && !last.modal) push(route(state.page, true))
    else if (!state.modal && last.modal && history.state?.sheet) history.back()
  })
  window.addEventListener('popstate', ({ state }) => {
    if (!state?.wort || !Object.hasOwn(pages, state.page)) return
    restoring = true
    try {
      if (store.getState().modal) {
        // Use the editor's normal close path, including its unsaved changes prompt.
        const close = document.querySelector('.sheet-title [aria-label="Закрыть"]')
        if (close) close.click()
        else store.setState({ modal: null })
        if (store.getState().modal) {
          push(route(store.getState().page, true))
          return
        }
      }
      if (state.sheet) history.replaceState(route(state.page), '')
      if (state.page !== store.getState().page) {
        store.setState({ page: state.page, filter: '' })
        window.scrollTo(0, 0)
      }
    } finally {
      restoring = false
    }
  })
}
