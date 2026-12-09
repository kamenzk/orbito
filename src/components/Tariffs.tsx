import { duration, money } from '../lib/format.ts'
import { plans } from '../lib/mock.ts'
import type { Currency, MonthCount } from '../lib/mock.ts'
import { Icon } from './Icons.tsx'
import { ScreenHeading } from './UI.tsx'

const planHints = ['Для старта', 'Популярный', 'На полгода', 'Лучшая цена']

interface Props {
  currency: Currency
  months: MonthCount
  onCurrency: (currency: Currency) => void
  onSelect: (months: MonthCount) => void
  onPay: () => void
}

export function Tariffs({ currency, months, onCurrency, onSelect, onPay }: Props) {
  const plan = plans.find((item) => item.months === months)!

  return (
    <>
      <ScreenHeading title="Тарифы" description="Выберите срок и валюту оплаты." />

      <div className="currency-switch" role="group" aria-label="Валюта оплаты">
        <button type="button" aria-pressed={currency === 'rub'} onClick={() => onCurrency('rub')}>₽ Рубли</button>
        <button type="button" aria-pressed={currency === 'stars'} onClick={() => onCurrency('stars')}>
          <Icon name="star" size={17} /> Stars
        </button>
      </div>

      <fieldset className="plan-picker">
        <legend className="kicker">Период подписки</legend>
        <div className="plan-grid">
          {plans.map((item, index) => (
            <label className="card plan-card" key={item.months}>
              <input type="radio" name="plan" checked={months === item.months} onChange={() => onSelect(item.months)} />
              <span className="plan-title">{duration(item.months, ['месяц', 'месяца', 'месяцев'])}<span className="plan-radio" /></span>
              <strong className="plan-price">{money(item[currency], currency)}</strong>
              <span className="plan-hint">{planHints[index]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <button type="button" className="button button--yellow button--wide" onClick={onPay}>
        <Icon name="wallet" /> Оплатить <strong className="trailing-icon">{money(plan[currency], currency)}</strong>
      </button>
    </>
  )
}
