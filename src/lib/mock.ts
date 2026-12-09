export const tabs = ['home', 'tariffs', 'connect', 'partners'] as const
export type Tab = (typeof tabs)[number]
export type Currency = 'rub' | 'stars'

export const plans = [
  { months: 1, rub: 100, stars: 99 },
  { months: 3, rub: 250, stars: 249 },
  { months: 6, rub: 450, stars: 449 },
  { months: 12, rub: 800, stars: 790 },
] as const

export type MonthCount = (typeof plans)[number]['months']
export const DAY = 86_400_000
export const DEVICE_LIMIT = 2
export const TOP_UP = 500

export function mockIdentity() {
  const token = Array.from(crypto.getRandomValues(new Uint8Array(6)), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('')
  const id = crypto.randomUUID?.() ?? `282ff521-b041-4d37-a59f-${token}`

  return {
    key: `vless://${id}@demo.invalid:443?type=tcp&encryption=none#Orbito-demo`,
    referralCode: `ORB-${token.slice(0, 8).toUpperCase()}`,
  }
}
