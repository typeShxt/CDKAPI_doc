// Fenced code blocks get a copy button from the default theme; inline code has
// none. This adds one that shows up when the pointer is over the snippet.
const WRAP = 'copy-inline'
const BTN = 'copy-inline-btn'
const ICON =
  '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h8"></path></svg>'

function writeClipboard(text: string) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text)
  const area = document.createElement('textarea')
  area.value = text
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  document.execCommand('copy')
  area.remove()
  return Promise.resolve()
}

function enhance() {
  document.querySelectorAll<HTMLElement>('.vp-doc code').forEach((code) => {
    if (code.closest('pre')) return
    if (code.parentElement?.classList.contains(WRAP)) return

    const text = code.textContent ?? ''
    if (!text.trim()) return

    const wrap = document.createElement('span')
    wrap.className = WRAP
    code.replaceWith(wrap)
    wrap.appendChild(code)

    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = BTN
    btn.setAttribute('aria-label', '复制')
    btn.innerHTML = ICON
    btn.addEventListener('click', (event) => {
      event.preventDefault()
      event.stopPropagation()
      Promise.resolve(writeClipboard(text)).then(() => {
        btn.classList.add('is-copied')
        window.setTimeout(() => btn.classList.remove('is-copied'), 1200)
      })
    })
    wrap.appendChild(btn)
  })
}

export function setupInlineCopy(router: {
  onAfterRouteChanged?: (to?: string) => void
}) {
  if (typeof window === 'undefined') return

  const run = () => requestAnimationFrame(enhance)
  const previous = router.onAfterRouteChanged
  router.onAfterRouteChanged = (to?: string) => {
    previous?.(to)
    run()
  }

  let tries = 0
  const waitForContent = () => {
    if (document.querySelector('.vp-doc') || tries++ > 120) run()
    else requestAnimationFrame(waitForContent)
  }
  waitForContent()
}
