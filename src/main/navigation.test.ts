import { describe, expect, it, vi } from 'vitest'
import {
  classifyMainFrameNavigation,
  classifyWindowOpen,
  installViewNavigationGuards,
  isAllowedInViewUrl,
  isExternalBrowserUrl,
  type GuardableWebContents,
  type NavigationEventLike
} from './navigation'

const RADAR_URL = 'http://127.0.0.1:54321'

function createFakeWebContents() {
  let windowOpenHandler: ((details: { url: string }) => { action: 'deny' | 'allow' }) | null = null
  const listeners = new Map<string, Array<(...args: unknown[]) => void>>()

  const webContents: GuardableWebContents = {
    setWindowOpenHandler(handler) {
      windowOpenHandler = handler
    },
    on(event, listener) {
      const list = listeners.get(event) ?? []
      list.push(listener as (...args: unknown[]) => void)
      listeners.set(event, list)
      return webContents
    }
  }

  return {
    webContents,
    triggerWindowOpen(url: string) {
      if (!windowOpenHandler) throw new Error('windowOpenHandler not registered')
      return windowOpenHandler({ url })
    },
    emit(event: 'will-navigate' | 'will-redirect', ...args: unknown[]) {
      for (const listener of listeners.get(event) ?? []) {
        listener(...args)
      }
    }
  }
}

describe('navigation URL classification', () => {
  it('only treats http and https URLs as external browser destinations', () => {
    expect(isExternalBrowserUrl('https://github.com/skyhook-io/radar')).toBe(true)
    expect(isExternalBrowserUrl('http://localhost:8080/metrics')).toBe(true)
    expect(isExternalBrowserUrl('http://127.0.0.1:54321/resources/pods')).toBe(true)
    expect(isExternalBrowserUrl('HTTPS://EXAMPLE.COM/docs')).toBe(true)

    expect(isExternalBrowserUrl('file:///etc/passwd')).toBe(false)
    expect(isExternalBrowserUrl('javascript:alert(1)')).toBe(false)
    expect(isExternalBrowserUrl('about:blank')).toBe(false)
    expect(isExternalBrowserUrl('blob:http://127.0.0.1:54321/uuid')).toBe(false)
    expect(isExternalBrowserUrl('not a url')).toBe(false)
    expect(isExternalBrowserUrl('')).toBe(false)
  })

  it('allows only exact same-origin Radar routes inside the Radar view', () => {
    expect(isAllowedInViewUrl(`${RADAR_URL}/resources/pods?namespaces=default`, RADAR_URL)).toBe(
      true
    )
    expect(isAllowedInViewUrl('http://127.0.0.1:8080/', RADAR_URL)).toBe(false)
    expect(isAllowedInViewUrl('http://localhost:54321/resources/pods', RADAR_URL)).toBe(false)
    expect(isAllowedInViewUrl('https://127.0.0.1:54321/', RADAR_URL)).toBe(false)
    expect(isAllowedInViewUrl(`blob:${RADAR_URL}/1234`, RADAR_URL)).toBe(false)
    expect(isAllowedInViewUrl(`${RADAR_URL}/resources/pods`, null)).toBe(false)
  })

  it('restricts file: overlay views to their own document path', () => {
    const overlayUrl = 'file:///Applications/Captain.app/out/renderer/index.html'
    expect(isAllowedInViewUrl(`${overlayUrl}#settings`, overlayUrl)).toBe(true)
    expect(isAllowedInViewUrl('file:///etc/hosts', overlayUrl)).toBe(false)
    expect(isAllowedInViewUrl('https://example.com', overlayUrl)).toBe(false)
  })

  it('never allows window.open inside Captain and routes web URLs to the default browser', () => {
    expect(classifyWindowOpen('https://example.com')).toBe('open-external')
    expect(classifyWindowOpen('http://localhost:8080')).toBe('open-external')
    expect(classifyWindowOpen(`${RADAR_URL}/workload/deployments/default/api`)).toBe(
      'open-external'
    )
    expect(classifyWindowOpen('about:blank')).toBe('deny')
    expect(classifyWindowOpen('file:///tmp/test.html')).toBe('deny')
  })

  it('routes cross-origin main-frame navigations to the default browser instead of replacing Radar', () => {
    expect(classifyMainFrameNavigation(`${RADAR_URL}/topology`, RADAR_URL)).toBe('allow')
    expect(classifyMainFrameNavigation('https://github.com/dech-nik/Captain', RADAR_URL)).toBe(
      'open-external'
    )
    expect(classifyMainFrameNavigation('http://localhost:8080/dashboard', RADAR_URL)).toBe(
      'open-external'
    )
    expect(classifyMainFrameNavigation('http://127.0.0.1:9090/metrics', RADAR_URL)).toBe(
      'open-external'
    )
    expect(classifyMainFrameNavigation('file:///Users/test/report.html', RADAR_URL)).toBe('deny')
  })
})

describe('installViewNavigationGuards', () => {
  it('denies every secondary window and opens web links in the default browser', () => {
    const fake = createFakeWebContents()
    const openExternal = vi.fn()
    installViewNavigationGuards(fake.webContents, () => RADAR_URL, openExternal)

    expect(fake.triggerWindowOpen('https://github.com/skyhook-io/radar')).toEqual({
      action: 'deny'
    })
    expect(fake.triggerWindowOpen('http://localhost:8080/')).toEqual({ action: 'deny' })
    expect(fake.triggerWindowOpen(`${RADAR_URL}/resources/ingresses`)).toEqual({
      action: 'deny'
    })
    expect(fake.triggerWindowOpen('about:blank')).toEqual({ action: 'deny' })
    expect(fake.triggerWindowOpen('javascript:void(0)')).toEqual({ action: 'deny' })

    expect(openExternal).toHaveBeenCalledTimes(3)
    expect(openExternal).toHaveBeenNthCalledWith(1, 'https://github.com/skyhook-io/radar')
    expect(openExternal).toHaveBeenNthCalledWith(2, 'http://localhost:8080/')
    expect(openExternal).toHaveBeenNthCalledWith(3, `${RADAR_URL}/resources/ingresses`)
  })

  it('prevents non-Radar links from replacing the Radar view and opens them externally', () => {
    const fake = createFakeWebContents()
    const openExternal = vi.fn()
    installViewNavigationGuards(fake.webContents, () => RADAR_URL, openExternal)

    const sameOriginEvent: NavigationEventLike = {
      url: `${RADAR_URL}/resources/pods`,
      preventDefault: vi.fn()
    }
    fake.emit('will-navigate', sameOriginEvent)
    expect(sameOriginEvent.preventDefault).not.toHaveBeenCalled()
    expect(openExternal).not.toHaveBeenCalled()

    const externalEvent: NavigationEventLike = {
      url: 'https://docs.example.com/guide',
      preventDefault: vi.fn()
    }
    fake.emit('will-navigate', externalEvent)
    expect(externalEvent.preventDefault).toHaveBeenCalledOnce()
    expect(openExternal).toHaveBeenCalledWith('https://docs.example.com/guide')

    const portForwardEvent: NavigationEventLike = {
      url: 'http://127.0.0.1:8080/app',
      preventDefault: vi.fn()
    }
    fake.emit('will-navigate', portForwardEvent)
    expect(portForwardEvent.preventDefault).toHaveBeenCalledOnce()
    expect(openExternal).toHaveBeenCalledWith('http://127.0.0.1:8080/app')

    const fileDropEvent: NavigationEventLike = {
      url: 'file:///C:/secret.txt',
      preventDefault: vi.fn()
    }
    fake.emit('will-navigate', fileDropEvent)
    expect(fileDropEvent.preventDefault).toHaveBeenCalledOnce()
    expect(openExternal).toHaveBeenCalledTimes(2)
  })

  it('blocks external main-frame redirects while ignoring subframe redirects', () => {
    const fake = createFakeWebContents()
    const openExternal = vi.fn()
    installViewNavigationGuards(fake.webContents, () => RADAR_URL, openExternal)

    const subframeRedirect: NavigationEventLike = {
      url: 'https://embed.example.com/widget',
      isMainFrame: false,
      preventDefault: vi.fn()
    }
    fake.emit('will-redirect', subframeRedirect)
    expect(subframeRedirect.preventDefault).not.toHaveBeenCalled()
    expect(openExternal).not.toHaveBeenCalled()

    const sameOriginRedirect: NavigationEventLike = {
      url: `${RADAR_URL}/overview`,
      isMainFrame: true,
      preventDefault: vi.fn()
    }
    fake.emit('will-redirect', sameOriginRedirect)
    expect(sameOriginRedirect.preventDefault).not.toHaveBeenCalled()
    expect(openExternal).not.toHaveBeenCalled()

    const externalRedirect: NavigationEventLike = {
      url: 'https://external.example.com/login',
      isMainFrame: true,
      preventDefault: vi.fn()
    }
    fake.emit('will-redirect', externalRedirect)
    expect(externalRedirect.preventDefault).toHaveBeenCalledOnce()
    expect(openExternal).toHaveBeenCalledWith('https://external.example.com/login')
  })
})
