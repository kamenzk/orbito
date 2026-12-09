import { DAY, DEVICE_LIMIT, mockIdentity, plans, tabs, TOP_UP } from './mock.ts'
import type { Currency, MonthCount, Tab } from './mock.ts'

export const STORAGE_KEY = 'orbito.cabinet.v1'

type Payment = { at: number; currency: Currency; amount: number } & (
  | { kind: 'topup' }
  | { kind: 'subscription'; months: MonthCount }
)

export type BillingAction = { currency: Currency } & (
  | { kind: 'topup' }
  | { kind: 'subscription'; months: MonthCount }
)

export interface CabinetState {
  tab: Tab
  currency: Currency
  selectedMonths: MonthCount
  balance: Record<Currency, number>
  expiresAt: number
  trial: boolean
  devices: number
  key: string
  payments: Payment[]
  referralCode: string
  invited: number
  earnings: number
}

export function createState(now = Date.now()): CabinetState {
  return {
    tab: 'home',
    currency: 'rub',
    selectedMonths: 1,
    balance: { rub: 150, stars: 125 },
    expiresAt: now + 3 * DAY,
    trial: true,
    devices: 0,
    payments: [],
    invited: 8,
    earnings: 240,
    ...mockIdentity(),
  }
}

const isCount = (value: number) => Number.isSafeInteger(value) && value >= 0
const isDate = (value: number) => isCount(value) && Number.isFinite(new Date(value).getTime())
const isCurrency = (value: Currency) => value === 'rub' || value === 'stars'
const isMonths = (value: MonthCount) => plans.some((plan) => plan.months === value)

function isState(state: CabinetState | null): state is CabinetState {
  return Boolean(
    state && tabs.includes(state.tab) && isCurrency(state.currency) && isMonths(state.selectedMonths) &&
    state.balance && isCount(state.balance.rub) && isCount(state.balance.stars) &&
    isDate(state.expiresAt) && typeof state.trial === 'boolean' &&
    isCount(state.devices) && state.devices <= DEVICE_LIMIT &&
    typeof state.key === 'string' && /^vless:\/\/[^@]+@demo\.invalid:443\?/.test(state.key) &&
    typeof state.referralCode === 'string' && /^ORB-[\dA-F]{8}$/.test(state.referralCode) &&
    isCount(state.invited) && isCount(state.earnings) &&
    Array.isArray(state.payments) && state.payments.every((item) =>
      item && isDate(item.at) && isCount(item.amount) && isCurrency(item.currency) &&
      (item.kind === 'topup' || (item.kind === 'subscription' && isMonths(item.months))),
    ),
  )
}

export function loadState(): CabinetState {
  try {
    const state = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as CabinetState | null
    if (isState(state)) return state
  } catch {
    // A blocked store or corrupted entry must not stop the demo from opening.
  }
  return createState()
}

export function saveState(state: CabinetState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // The current session still works when browser storage is unavailable.
  }
}

export function billingAmount(action: BillingAction) {
  return action.kind === 'topup' ? TOP_UP : plans.find((plan) => plan.months === action.months)![action.currency]
}

export function settlePayment(state: CabinetState, action: BillingAction, now = Date.now()): CabinetState {
  const amount = billingAmount(action)
  const { currency } = action
  const balance = { ...state.balance }
  const payments = [{ ...action, amount, at: now }, ...state.payments]

  if (action.kind === 'topup') {
    balance[currency] += amount
    return { ...state, balance, payments }
  }

  balance[currency] = Math.max(0, balance[currency] - amount)
  const date = new Date(Math.max(now, state.expiresAt))
  const day = date.getDate()
  date.setDate(1)
  date.setMonth(date.getMonth() + action.months)
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  date.setDate(Math.min(day, last))

  return { ...state, balance, payments, trial: false, expiresAt: date.getTime() }
}
