import { useEffect, useState } from 'react'
import { duration, formatDate } from '../lib/format.ts'
import { DAY, DEVICE_LIMIT } from '../lib/mock.ts'
import type { CabinetState } from '../lib/store.ts'
import { Icon, Planet, Rocket } from './Icons.tsx'
import { ScreenHeading } from './UI.tsx'

interface Props {
  state: CabinetState
  name: string
  onConnect: () => void
  onRenew: () => void
  onGift: () => void
}

export function Home({ state, name, onConnect, onRenew, onGift }: Props) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  const days = Math.ceil((state.expiresAt - now) / DAY)
  const expired = days <= 0
  const title = expired ? 'Истекла' : state.trial ? duration(days, ['день', 'дня', 'дней']) : 'Активна'
  const date = formatDate(state.expiresAt)

  return (
    <>
      <ScreenHeading title={`Привет, ${name}!`} description="Ваша подписка под контролем." />

      <section className="card subscription" aria-labelledby="subscription-title">
        <div className="subscription-head">
          <h2 className="kicker" id="subscription-title"><Icon name="sparkle" size={15} /> Подписка</h2>
          <span className={`chip subscription-status${expired ? ' subscription-status--expired' : ''}`}>
            <span className="status-dot" />{expired ? 'Неактивна' : state.trial ? 'Демо-триал' : 'Активна'}
          </span>
        </div>
        <div className="subscription-body">
          <Planet className="subscription-planet" />
          <strong>{title}</strong>
          <p>{expired ? `Действовала до ${date}` : state.trial ? 'пробного доступа' : `До ${date}`}</p>
        </div>
        <div className="device-line">
          <span className="mini-tile"><Icon name="device" size={19} /></span>
          <div><strong>Устройства</strong><small>Лимит подписки</small></div>
          <span className="device-count">{state.devices} / {DEVICE_LIMIT}</span>
        </div>
      </section>

      <div className="home-actions">
        <button className="button button--yellow button--wide" type="button" onClick={onConnect}>
          <Icon name="link" />Подключить устройство<Icon name="arrow" className="trailing-icon" />
        </button>
        <button className="button button--wide" type="button" onClick={onRenew}>
          <Icon name="refresh" />Продлить подписку<Icon name="chevron" className="trailing-icon" />
        </button>
      </div>

      <button className="card gift-card" type="button" aria-label="Подарить подписку" aria-describedby="gift-note" onClick={onGift}>
        <span className="kicker"><Icon name="gift" size={15} /> Подарочный доступ</span>
        <strong>Подарить<br />подписку</strong>
        <span id="gift-note" className="gift-description">Месяц на орбите для друга</span>
        <Rocket className="gift-rocket" />
        <span className="gift-arrow"><Icon name="diagonal" size={17} /></span>
      </button>
    </>
  )
}
