export type NavigationDecision = 'allow' | 'open-external' | 'deny'

export interface NavigationEventLike {
  preventDefault(): void
  url?: string
  isMainFrame?: boolean
}

export interface GuardableWebContents {
  setWindowOpenHandler(
    handler: (details: { url: string }) => { action: 'deny' | 'allow' }
  ): void
  on(
    event: 'will-navigate',
    listener: (event: NavigationEventLike, url?: string) => void
  ): unknown
  on(
    event: 'will-redirect',
    listener: (
      event: NavigationEventLike,
      url?: string,
      isInPlace?: boolean,
      isMainFrame?: boolean
    ) => void
  ): unknown
}

function parseUrl(rawUrl: string): URL | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null
  try {
    return new URL(rawUrl)
  } catch {
    return null
  }
}

/**
 * Returns true only for web URLs that should be opened in the OS default browser.
 * Restricting to http/https avoids forwarding file:, javascript:, about:, blob:, or
 * custom protocol handlers to shell.openExternal.
 */
export function isExternalBrowserUrl(rawUrl: string): boolean {
  const parsed = parseUrl(rawUrl)
  if (!parsed) return false
  return parsed.protocol === 'http:' || parsed.protocol === 'https:'
}

/**
 * Returns true when `targetUrl` stays within the view's own loaded app origin/document.
 */
export function isAllowedInViewUrl(targetUrl: string, allowedUrl: string | null): boolean {
  if (!allowedUrl) return false
  const expected = parseUrl(allowedUrl)
  const target = parseUrl(targetUrl)
  if (!expected || !target) return false
  if (target.protocol !== expected.protocol) return false

  if (expected.protocol === 'http:' || expected.protocol === 'https:') {
    return target.origin === expected.origin
  }
  if (expected.protocol === 'file:') {
    return target.pathname === expected.pathname
  }
  return false
}

/**
 * Decides how to handle a new-window request (`window.open`, `target="_blank"`,
 * Ctrl/Cmd+click, middle-click). Captain never opens secondary Electron windows.
 */
export function classifyWindowOpen(url: string): 'open-external' | 'deny' {
  return isExternalBrowserUrl(url) ? 'open-external' : 'deny'
}

/**
 * Decides how to handle a main-frame navigation or redirect inside a WebContentsView.
 * Same-origin app navigations stay in place; external web links open in the default
 * browser instead of replacing Radar; everything else is denied.
 */
export function classifyMainFrameNavigation(
  url: string,
  allowedUrl: string | null
): NavigationDecision {
  if (isAllowedInViewUrl(url, allowedUrl)) {
    return 'allow'
  }
  return isExternalBrowserUrl(url) ? 'open-external' : 'deny'
}

export function installViewNavigationGuards(
  webContents: GuardableWebContents,
  getAllowedUrl: () => string | null,
  openExternal: (url: string) => void
): void {
  webContents.setWindowOpenHandler(({ url }) => {
    if (classifyWindowOpen(url) === 'open-external') {
      openExternal(url)
    }
    return { action: 'deny' }
  })

  const handleMainFrameNavigation = (
    event: NavigationEventLike,
    legacyUrl?: string
  ): void => {
    const targetUrl = event.url || legacyUrl || ''
    const decision = classifyMainFrameNavigation(targetUrl, getAllowedUrl())
    if (decision === 'allow') return
    event.preventDefault()
    if (decision === 'open-external') {
      openExternal(targetUrl)
    }
  }

  webContents.on('will-navigate', (event, legacyUrl) => {
    handleMainFrameNavigation(event, legacyUrl)
  })

  webContents.on('will-redirect', (event, legacyUrl, _isInPlace, legacyIsMainFrame) => {
    const isMainFrame = event.isMainFrame ?? legacyIsMainFrame ?? true
    if (!isMainFrame) return
    handleMainFrameNavigation(event, legacyUrl)
  })
}
