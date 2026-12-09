import type { Currency } from './mock.ts'

const numbers = new Intl.NumberFormat('ru-RU')
const dates = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
const plurals = new Intl.PluralRules('ru-RU')

export function money(amount: number, currency: Currency) {
  return `${numbers.format(amount)}\u00a0${currency === 'rub' ? '₽' : '⭐'}`
}

export function formatDate(at: number) {
  return dates.format(at)
}

export function duration(value: number, units: [string, string, string]) {
  const category = plurals.select(value)
  return `${value} ${units[category === 'one' ? 0 : category === 'few' ? 1 : 2]}`
}
