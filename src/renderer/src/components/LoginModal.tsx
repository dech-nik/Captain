import React, { useEffect, useRef, useState } from 'react'
import type { MessageKey } from '@shared/i18n'
import type { LoginStep, LoginUiState, TeleportMfaMode } from '@shared/types'
import { CaptainWordmark } from './BrandMark'
import { EmbeddedTerminal } from './EmbeddedTerminal'
import { useT } from '../locale'

interface LoginModalProps {
  login: LoginUiState
}

type Translate = (key: MessageKey) => string

function getTeleportHeading(step: LoginStep, t: Translate): { title: string; subtitle: string } {
  switch (step) {
    case 'proxy_input':
      return { title: t('loginConnectTitle'), subtitle: t('loginConnectSubtitle') }
    case 'username':
      return { title: t('loginSignInTitle'), subtitle: t('loginUsernameSubtitle') }
    case 'password':
      return { title: t('loginSignInTitle'), subtitle: t('loginPasswordSubtitle') }
    case 'yubikey_pin':
      return { title: t('loginPinTitle'), subtitle: t('loginPinSubtitle') }
    case 'yubikey_touch':
      return { title: t('loginTouchTitle'), subtitle: t('loginTouchSubtitle') }
    case 'mfa_touch_or_otp':
      return { title: t('loginMfaTitle'), subtitle: t('loginMfaOrOtpSubtitle') }
    case 'otp':
      return { title: t('loginMfaTitle'), subtitle: t('loginOtpSubtitle') }
    case 'syncing_kubeconfig':
      return { title: t('loginSyncTitle'), subtitle: t('loginSyncSubtitle') }
    case 'success':
      return { title: t('loginSuccessTitle'), subtitle: t('loginSuccessSubtitle') }
    case 'error':
      return { title: t('loginErrorTitle'), subtitle: t('loginErrorSubtitle') }
    default:
      return { title: t('loginPrepareTitle'), subtitle: t('loginPrepareSubtitle') }
  }
}

function computeInitials(username?: string): string {
  if (!username) return 'TP'
  const local = username.split('@')[0] || username
  const parts = local.split(/[._-]+/).filter(Boolean)
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  }
  return local.slice(0, 2).toUpperCase()
}

function formatHostDisplay(proxyAddr?: string): string | undefined {
  if (!proxyAddr) return undefined
  return proxyAddr.replace(/:443$/, '')
}

function mfaLabel(mode: TeleportMfaMode, t: Translate): string {
  switch (mode) {
    case 'cross-platform':
      return t('mfaHardware')
    case 'platform':
      return t('mfaPasskey')
    case 'otp':
      return t('mfaTotpShort')
    default:
      return t('mfaAutomatic')
  }
}

export const LoginModal: React.FC<LoginModalProps> = ({ login }) => {
  const t = useT()
  const [inputValue, setInputValue] = useState('')
  const [showSecret, setShowSecret] = useState(false)
  const [proxyInput, setProxyInput] = useState(login.teleport.proxyAddr || '')
  const [usernameOverride, setUsernameOverride] = useState(login.teleport.username || '')
  const [mfaMode, setMfaMode] = useState<TeleportMfaMode>(login.mfaMode || 'auto')
  const [editingIdentity, setEditingIdentity] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)

  const inputRef = useRef<HTMLInputElement | null>(null)
  const proxyInputRef = useRef<HTMLInputElement | null>(null)

  const showTerminal = terminalOpen || login.forceTerminalOpen
  const heading = getTeleportHeading(login.step, t)

  const needsTextInput =
    login.step === 'password' ||
    login.step === 'yubikey_pin' ||
    login.step === 'otp' ||
    login.step === 'mfa_touch_or_otp' ||
    login.step === 'username' ||
    login.step === 'unknown_prompt'

  const showYubikeyTouchBox =
    login.step === 'yubikey_touch' || login.step === 'mfa_touch_or_otp'

  const isSecretField = login.step === 'password' || login.step === 'yubikey_pin'
  const isOtpStep = login.step === 'otp' || login.step === 'mfa_touch_or_otp'

  useEffect(() => {
    if (login.teleport.proxyAddr) {
      setProxyInput(login.teleport.proxyAddr)
    }
  }, [login.teleport.proxyAddr])

  useEffect(() => {
    if (login.teleport.username) {
      setUsernameOverride(login.teleport.username)
    }
  }, [login.teleport.username])

  useEffect(() => {
    setMfaMode(login.mfaMode || 'auto')
  }, [login.mfaMode])

  useEffect(() => {
    setInputValue(login.step === 'username' ? login.teleport.username || '' : '')
    setShowSecret(false)
    if (login.step === 'proxy_input') {
      setEditingIdentity(false)
      setTimeout(() => proxyInputRef.current?.focus(), 40)
    } else if (needsTextInput && !editingIdentity) {
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [login.step, needsTextInput, editingIdentity, login.teleport.username])

  const handleProxySubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    if (!proxyInput.trim()) return
    await window.launcherApi.submitProxyConfig(
      proxyInput.trim(),
      usernameOverride.trim() || undefined,
      mfaMode
    )
  }

  const handleApplyIdentitySwitch = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    setEditingIdentity(false)
    setInputValue('')
    await window.launcherApi.retryAuth(
      usernameOverride.trim() || undefined,
      proxyInput.trim() || undefined,
      mfaMode
    )
  }

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    const payload = login.step === 'password' ? inputValue : inputValue.trim()
    if (!payload && login.step !== 'password') return
    setInputValue('')
    await window.launcherApi.submitAuthInput(payload)
  }

  const handleRetry = async (): Promise<void> => {
    setInputValue('')
    await window.launcherApi.retryAuth(
      usernameOverride.trim() || undefined,
      proxyInput.trim() || undefined,
      mfaMode
    )
  }

  const getFieldLabel = (): string => {
    switch (login.step) {
      case 'password':
        return t('fieldPassword')
      case 'yubikey_pin':
        return t('fieldPin')
      case 'mfa_touch_or_otp':
      case 'otp':
        return t('fieldOtp')
      case 'username':
        return t('fieldUsername')
      default:
        return login.promptText || t('fieldInput')
    }
  }

  const getSubmitButtonLabel = (): string => {
    switch (login.step) {
      case 'password':
      case 'username':
        return t('continueSignIn')
      case 'otp':
      case 'mfa_touch_or_otp':
        return t('confirmCode')
      case 'yubikey_pin':
        return t('confirmPin')
      default:
        return t('continue')
    }
  }

  const hostDisplay = formatHostDisplay(login.teleport.proxyAddr)

  return (
    <div className="overlay-backdrop">
      <div className={`dialog-shell ${showTerminal ? 'dialog-shell-wide' : ''}`}>
        <div className="dialog-accent-bar" />

        {/* Clean Captain Top Frame */}
        <div className="dialog-header">
          <div className="header-brand-row">
            <CaptainWordmark height={28} />
          </div>

          <div className="header-actions">
            {login.step !== 'proxy_input' && (
              <button
                type="button"
                className={`btn-ghost-icon ${showTerminal ? 'is-open' : ''}`}
                onClick={() => setTerminalOpen((prev) => !prev)}
                title={t('toggleConsole')}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="4 17 10 11 4 5" />
                  <line x1="12" y1="19" x2="20" y2="19" />
                </svg>
                <span>{t('console')}</span>
              </button>
            )}
            <button
              type="button"
              className="btn-ghost-icon"
              onClick={() => window.launcherApi.openSettings()}
              title={t('openSettingsTitle')}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
              <span>{t('settingsTitle')}</span>
            </button>
          </div>
        </div>

        <div className="dialog-body">
          {/* Teleport Sign-In Header */}
          <div className="teleport-auth-hero">
            <h2 className="teleport-auth-title">{heading.title}</h2>
            <p className="teleport-auth-subtitle">{heading.subtitle}</p>
            {hostDisplay && login.step !== 'proxy_input' && (
              <div className="teleport-cluster-pill">
                <span className="teleport-cluster-dot" />
                <span>{hostDisplay}</span>
                {login.teleport.kubeCluster && (
                  <>
                    <span style={{ color: '#cbd5e1' }}>/</span>
                    <span>{login.teleport.kubeCluster}</span>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Visible User Identity Card + Inline Account Switcher */}
          {login.step !== 'proxy_input' && login.step !== 'error' && (
            <>
              <div className="identity-card">
                <div className="identity-card-left">
                  <div className="identity-avatar">
                    {computeInitials(login.teleport.username)}
                  </div>
                  <div className="identity-meta">
                    <span className="identity-user">
                      {login.teleport.username || t('localOsUser')}
                    </span>
                    <span className="identity-sub">
                      <span>{login.teleport.proxyAddr || t('teleportGateway')}</span>
                      {login.mfaMode !== 'auto' && (
                        <>
                          <span>·</span>
                          <span>{mfaLabel(login.mfaMode, t)}</span>
                        </>
                      )}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="identity-edit-btn"
                  onClick={() => setEditingIdentity((prev) => !prev)}
                >
                  {editingIdentity ? t('close') : t('changeAccount')}
                </button>
              </div>

              {editingIdentity && (
                <form className="identity-editor-panel form-stack" onSubmit={handleApplyIdentitySwitch}>
                  <div className="field-block">
                    <label className="field-label">{t('teleportUsername')}</label>
                    <div className="input-well">
                      <input
                        type="text"
                        className="well-input"
                        value={usernameOverride}
                        onChange={(e) => setUsernameOverride(e.target.value)}
                        placeholder="user@example.com"
                        autoComplete="username"
                        spellCheck={false}
                      />
                    </div>
                  </div>

                  <div className="field-block">
                    <label className="field-label">{t('teleportProxyServer')}</label>
                    <div className="input-well">
                      <input
                        type="text"
                        className="well-input"
                        value={proxyInput}
                        onChange={(e) => setProxyInput(e.target.value)}
                        placeholder="teleport.example.com:443"
                        spellCheck={false}
                      />
                    </div>
                  </div>

                  <div className="field-block">
                    <label className="field-label">{t('mfaMethod')}</label>
                    <div className="input-well">
                      <select
                        className="well-select"
                        value={mfaMode}
                        onChange={(e) => setMfaMode(e.target.value as TeleportMfaMode)}
                      >
                        <option value="auto">{t('mfaAutoSuggested')}</option>
                        <option value="cross-platform">{t('mfaCrossPlatform')}</option>
                        <option value="platform">{t('mfaDevicePasskey')}</option>
                        <option value="otp">{t('mfaOtp')}</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-block" disabled={!proxyInput.trim()}>
                    {t('reconnectWithIdentity')}
                  </button>
                </form>
              )}
            </>
          )}

          {login.errorMessage && (
            <div className="callout-error">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>{login.errorMessage}</span>
            </div>
          )}

          {/* STEP 0: Initial Teleport Server & Identity Setup */}
          {login.step === 'proxy_input' && (
            <form id="proxy-setup-form" className="form-stack" onSubmit={handleProxySubmit}>
              <div className="field-block">
                <label className="field-label">{t('proxyAddress')}</label>
                <div className="input-well">
                  <span className="input-leading-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </span>
                  <input
                    ref={proxyInputRef}
                    type="text"
                    className="well-input"
                    value={proxyInput}
                    onChange={(e) => setProxyInput(e.target.value)}
                    placeholder="teleport.example.com:443"
                    autoComplete="off"
                    spellCheck={false}
                  />
                </div>
              </div>

              <div className="field-block">
                <div className="field-label-row">
                  <label className="field-label">{t('fieldUsername')}</label>
                  <span className="field-hint">{t('rememberedHint')}</span>
                </div>
                <div className="input-well">
                  <span className="input-leading-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    className="well-input"
                    value={usernameOverride}
                    onChange={(e) => setUsernameOverride(e.target.value)}
                    placeholder="user@example.com"
                    autoComplete="username"
                    spellCheck={false}
                  />
                </div>
              </div>

              <div className="field-block">
                <label className="field-label">{t('preferredSecondFactor')}</label>
                <div className="input-well">
                  <select
                    className="well-select"
                    value={mfaMode}
                    onChange={(e) => setMfaMode(e.target.value as TeleportMfaMode)}
                  >
                    <option value="auto">{t('mfaAutomatic')}</option>
                    <option value="cross-platform">{t('mfaHardwareShort')}</option>
                    <option value="platform">{t('mfaPasskey')}</option>
                    <option value="otp">{t('mfaTotpShort')}</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block" disabled={!proxyInput.trim()}>
                <span>{t('continueToTeleport')}</span>
                <span className="kbd-hint">↵</span>
              </button>
            </form>
          )}

          {/* Hardware Security Key Touch Stage */}
          {!editingIdentity && showYubikeyTouchBox && (
            <div className="hardware-key-stage">
              <div className="hardware-key-beacon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="8" width="14" height="8" rx="2" />
                  <path d="M17 10h4v4h-4" />
                  <circle className="key-led" cx="10" cy="12" r="1.8" fill="#059669" stroke="none" />
                </svg>
              </div>
              <div className="hardware-key-copy">
                <span className="hardware-key-title">{t('touchSecurityKey')}</span>
                <span className="hardware-key-sub">
                  {t('loginTouchHint')}
                </span>
              </div>
            </div>
          )}

          {!editingIdentity && login.step === 'mfa_touch_or_otp' && (
            <div className="or-divider">{t('orUseOtp')}</div>
          )}

          {/* Primary Teleport Password / PIN / OTP Form */}
          {!editingIdentity && needsTextInput && (
            <form id="auth-step-form" className="form-stack" onSubmit={handleSubmit}>
              <div className="field-block">
                <label className="field-label">{getFieldLabel()}</label>
                <div className="input-well">
                  <span className="input-leading-icon">
                    {isOtpStep ? (
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <polyline points="9 12 11 14 15 10" />
                      </svg>
                    ) : isSecretField ? (
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    ) : (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    )}
                  </span>
                  <input
                    ref={inputRef}
                    type={isSecretField && !showSecret ? 'password' : 'text'}
                    className={`well-input ${isOtpStep ? 'well-input-otp' : ''}`}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={
                      login.step === 'yubikey_pin'
                        ? t('enterPin')
                        : isOtpStep
                          ? '000000'
                          : login.step === 'username'
                            ? 'user@example.com'
                            : login.step === 'password'
                              ? t('enterPassword')
                              : t('enterAnswer')
                    }
                    autoComplete={
                      isOtpStep ? 'one-time-code' : login.step === 'password' ? 'current-password' : 'off'
                    }
                    spellCheck={false}
                  />
                  {isSecretField && (
                    <button
                      type="button"
                      className="well-icon-btn"
                      onClick={() => setShowSecret((prev) => !prev)}
                      tabIndex={-1}
                      title={showSecret ? t('hidePassword') : t('showPassword')}
                    >
                      {showSecret ? (
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                      ) : (
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  )}
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                <span>{getSubmitButtonLabel()}</span>
                <span className="kbd-hint">↵</span>
              </button>
            </form>
          )}

          {/* Transitional states */}
          {!editingIdentity &&
            (login.step === 'starting' ||
              login.step === 'authenticating' ||
              login.step === 'syncing_kubeconfig') && (
              <div className="progress-stage">
                <div className="ring-spinner" />
                <span className="progress-text">{login.promptText}</span>
              </div>
            )}

          {login.step === 'success' && (
            <div className="callout-success">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>{login.promptText}</span>
            </div>
          )}

          {/* Error Recovery Form with Direct Identity & Proxy Controls */}
          {login.step === 'error' && (
            <div className="form-stack">
              <div className="field-block">
                <label className="field-label">{t('teleportUsername')}</label>
                <div className="input-well">
                  <input
                    type="text"
                    className="well-input"
                    value={usernameOverride}
                    onChange={(e) => setUsernameOverride(e.target.value)}
                    placeholder="user@example.com"
                    spellCheck={false}
                  />
                </div>
              </div>

              <div className="field-block">
                <label className="field-label">{t('teleportProxyAddress')}</label>
                <div className="input-well">
                  <input
                    type="text"
                    className="well-input"
                    value={proxyInput}
                    onChange={(e) => setProxyInput(e.target.value)}
                    placeholder="teleport.example.com:443"
                    spellCheck={false}
                  />
                </div>
              </div>

              <div className="field-block">
                <label className="field-label">{t('mfaMethod')}</label>
                <div className="input-well">
                  <select
                    className="well-select"
                    value={mfaMode}
                    onChange={(e) => setMfaMode(e.target.value as TeleportMfaMode)}
                  >
                    <option value="auto">{t('mfaAutomatic')}</option>
                    <option value="cross-platform">{t('mfaHardwareShort')}</option>
                    <option value="platform">{t('mfaPasskey')}</option>
                    <option value="otp">{t('mfaTotpShort')}</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <EmbeddedTerminal visible={showTerminal && login.step !== 'proxy_input'} />
        </div>

        <div className="dialog-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => window.launcherApi.cancelAuth()}
          >
            {login.step === 'proxy_input' ? t('continueWithoutTeleport') : t('cancel')}
          </button>

          <div className="footer-right">
            {!login.active && login.step === 'error' && (
              <button type="button" className="btn btn-primary" onClick={handleRetry}>
                <span>{t('signInAgain')}</span>
                <span className="kbd-hint">↵</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
