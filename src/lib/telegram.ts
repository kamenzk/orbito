interface TelegramWebApp {
  ready?: () => void
  expand?: () => void
  setHeaderColor?: (color: string) => void
  isVersionAtLeast?: (version: string) => boolean
  HapticFeedback?: { impactOccurred?: (style: 'light') => void }
  initDataUnsafe?: { user?: { first_name?: string } }
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TelegramWebApp }
  }
}

const forceDemo = new URLSearchParams(window.location.search).get('demo') === '1'
export const getWebApp = () => forceDemo ? undefined : window.Telegram?.WebApp

async function loadWebApp() {
  const app = getWebApp()
  // The SDK also defines WebApp in a normal browser; load it only for a Telegram launch.
  const launched = /[?&#]tgWebApp(?:Data|Version|Platform)=/.test(window.location.href)
  if (app || forceDemo || !launched || !navigator.onLine) return app

  const source = document.querySelector<HTMLTemplateElement>('#telegram-sdk')?.content.querySelector('script')
  if (!source) return undefined

  return new Promise<TelegramWebApp | undefined>((resolve) => {
    const script = document.createElement('script')
    script.src = source.src
    script.defer = source.defer
    script.onload = () => resolve(getWebApp())
    script.onerror = () => resolve(undefined)
    document.head.append(script)
  })
}

export const telegramReady = loadWebApp().then((app) => {
  app?.ready?.()
  app?.expand?.()
  app?.setHeaderColor?.(app.isVersionAtLeast?.('6.9') === false ? 'bg_color' : '#EAF3FF')
  return app
}).catch(() => undefined)

export function tapFeedback(app: TelegramWebApp | undefined) {
  try {
    if (app?.isVersionAtLeast?.('6.1') !== false) app?.HapticFeedback?.impactOccurred?.('light')
  } catch {
    // Haptics are optional and must not block an action.
  }
}
