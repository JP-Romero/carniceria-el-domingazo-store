import { useEffect, useState } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

const INSTALLED_STORAGE_KEY = 'domingazo_pwa_installed'
const DISMISSED_STORAGE_KEY = 'domingazo_pwa_banner_hidden'
const LEGACY_DISMISSED_KEY = 'domingazo_pwa_banner_dismissed_at'

function checkStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false
  const matchesDisplayMode =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: window-controls-overlay)').matches
  const isIOSStandalone =
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  const isAndroidApp =
    typeof document !== 'undefined' && document.referrer.startsWith('android-app://')
  let isPersistedInstalled = false
  try {
    isPersistedInstalled = localStorage.getItem(INSTALLED_STORAGE_KEY) === 'true'
  } catch {
    isPersistedInstalled = false
  }
  return matchesDisplayMode || isIOSStandalone || isAndroidApp || isPersistedInstalled
}

function checkBannerDismissed(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return sessionStorage.getItem(DISMISSED_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState<boolean>(() => checkStandaloneMode())
  const [isBannerDismissed, setIsBannerDismissed] = useState<boolean>(() => checkBannerDismissed())
  const [isIOS, setIsIOS] = useState(false)
  const [isAndroid, setIsAndroid] = useState(false)

  useEffect(() => {
    try {
      localStorage.removeItem(LEGACY_DISMISSED_KEY)
    } catch {
      // ignore storage errors
    }

    const updateInstalledState = () => {
      if (checkStandaloneMode()) {
        setIsInstalled(true)
        setDeferredPrompt(null)
      }
    }

    updateInstalledState()

    // Check installed related apps API when supported (Chromium)
    const navWithApps = navigator as unknown as {
      getInstalledRelatedApps?: () => Promise<Array<{ platform?: string }>>
    }
    if (typeof navWithApps.getInstalledRelatedApps === 'function') {
      navWithApps
        .getInstalledRelatedApps()
        .then((apps) => {
          if (apps && apps.length > 0) {
            setIsInstalled(true)
            setDeferredPrompt(null)
            try {
              localStorage.setItem(INSTALLED_STORAGE_KEY, 'true')
            } catch {
              // ignore storage errors
            }
          }
        })
        .catch(() => {
          // ignore unsupported / rejected calls
        })
    }

    const userAgent = window.navigator.userAgent.toLowerCase()
    setIsIOS(/iphone|ipad|ipod/.test(userAgent))
    setIsAndroid(/android/.test(userAgent))

    const standaloneQuery = window.matchMedia('(display-mode: standalone)')
    const handleDisplayModeChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsInstalled(true)
        setDeferredPrompt(null)
        try {
          localStorage.setItem(INSTALLED_STORAGE_KEY, 'true')
        } catch {
          // ignore storage errors
        }
      }
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      // If the browser fires beforeinstallprompt, the app is not currently installed
      try {
        if (localStorage.getItem(INSTALLED_STORAGE_KEY) === 'true') {
          localStorage.removeItem(INSTALLED_STORAGE_KEY)
        }
      } catch {
        // ignore storage errors
      }
      if (!window.matchMedia('(display-mode: standalone)').matches) {
        setIsInstalled(false)
      }
    }

    const handleAppInstalled = () => {
      setIsInstalled(true)
      setDeferredPrompt(null)
      try {
        localStorage.setItem(INSTALLED_STORAGE_KEY, 'true')
        sessionStorage.removeItem(DISMISSED_STORAGE_KEY)
      } catch {
        // ignore storage errors
      }
    }

    standaloneQuery.addEventListener?.('change', handleDisplayModeChange)
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)

    return () => {
      standaloneQuery.removeEventListener?.('change', handleDisplayModeChange)
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
    }
  }, [])

  const install = async () => {
    if (!deferredPrompt) return false
    await deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') {
      setIsInstalled(true)
      setDeferredPrompt(null)
      try {
        localStorage.setItem(INSTALLED_STORAGE_KEY, 'true')
        sessionStorage.removeItem(DISMISSED_STORAGE_KEY)
      } catch {
        // ignore storage errors
      }
      return true
    }
    return false
  }

  const dismissBanner = () => {
    setIsBannerDismissed(true)
    try {
      sessionStorage.setItem(DISMISSED_STORAGE_KEY, 'true')
    } catch {
      // ignore storage errors
    }
  }

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isBannerDismissed,
    isIOS,
    isAndroid,
    install,
    dismissBanner,
  }
}
