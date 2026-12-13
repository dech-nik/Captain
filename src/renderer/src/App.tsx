import React, { useEffect, useState } from 'react'
import { translate } from '@shared/i18n'
import type { AppStatusState } from '@shared/types'
import { CaptainIcon, CaptainWordmark } from './components/BrandMark'
import { LoginModal } from './components/LoginModal'
import { SettingsModal } from './components/SettingsModal'
import { WorkspaceOverlay } from './components/WorkspaceOverlay'
import { LocaleProvider } from './locale'

export const App: React.FC = () => {
  const [state, setState] = useState<AppStatusState | null>(null)

  useEffect(() => {
    if (!window.launcherApi) return undefined
    window.launcherApi.getState().then(setState).catch(() => {})
    const unsubscribe = window.launcherApi.onStateChange((next) => {
      setState(next)
    })
    return () => unsubscribe()
  }, [])

  if (!state) {
    return null
  }

  const t = (
    key: Parameters<typeof translate>[1],
    vars?: Record<string, string | number>
  ) => translate(state.preferences.locale, key, vars)

  let screen: React.ReactNode = null

  if (state.settingsOpen || state.phase === 'missing_binaries') {
    return (
      <SettingsModal
        binaries={state.binaries}
        preferences={state.preferences}
        workspace={state.workspace}
        errorMessage={state.errorMessage}
        canClose={state.phase !== 'missing_binaries'}
      />
    )
  } else if (state.phase === 'auth_required' && state.login) {
    screen = <LoginModal login={state.login} />
  } else if (state.phase === 'starting') {
    screen = (
      <div className="overlay-backdrop overlay-backdrop-solid">
        <div className="dialog-shell">
          <div className="dialog-accent-bar" />
          <div className="dialog-header">
            <div className="header-brand-row">
              <CaptainWordmark height={28} />
            </div>
            <CaptainIcon size={24} animated />
          </div>
          <div className="dialog-body">
            <h2 className="section-title">{t('startingTitle')}</h2>
            <p className="section-desc">{t('startingDesc')}</p>
            <div className="progress-stage">
              <div className="ring-spinner" />
              <span className="progress-text">{t('startingProgress')}</span>
            </div>
          </div>
        </div>
      </div>
    )
  } else if (state.phase === 'fatal_error') {
    screen = (
      <div className="overlay-backdrop overlay-backdrop-solid">
        <div className="dialog-shell">
          <div className="dialog-accent-bar" />
          <div className="dialog-header">
            <div className="header-brand-row">
              <CaptainWordmark height={28} />
              <span className="header-divider" />
              <span className="header-tag">{t('fatalTag')}</span>
            </div>
          </div>
          <div className="dialog-body">
            <h2 className="section-title">{t('fatalTitle')}</h2>
            <p className="section-desc">{t('fatalDesc')}</p>
            {state.errorMessage && (
              <div className="callout-error">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{state.errorMessage}</span>
              </div>
            )}
          </div>
          <div className="dialog-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => window.launcherApi.openSettings()}
            >
              {t('settingsEllipsis')}
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => window.launcherApi.restartBackend()}
            >
              {t('retryStart')}
            </button>
          </div>
        </div>
      </div>
    )
  } else if (state.phase === 'ready' && state.workspace.overlayMode === 'palette') {
    screen = <WorkspaceOverlay workspace={state.workspace} />
  }

  return <LocaleProvider locale={state.preferences.locale}>{screen}</LocaleProvider>
}

export default App
