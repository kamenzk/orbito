import { useEffect, useState } from 'react'
import { Banner } from './components/Banner.tsx'
import { Connect } from './components/Connect.tsx'
import { Home } from './components/Home.tsx'
import { Icon } from './components/Icons.tsx'
import { Modal } from './components/Modal.tsx'
import { Partners } from './components/Partners.tsx'
import { Preloader } from './components/Preloader.tsx'
import { TabBar } from './components/TabBar.tsx'
import { Tariffs } from './components/Tariffs.tsx'
import { CopyField } from './components/UI.tsx'
import { formatDate, money } from './lib/format.ts'
import { DEVICE_LIMIT } from './lib/mock.ts'
import type { Tab } from './lib/mock.ts'
import { billingAmount, loadState, saveState, settlePayment } from './lib/store.ts'
import type { BillingAction, CabinetState } from './lib/store.ts'
import { getWebApp, tapFeedback, telegramReady } from './lib/telegram.ts'

type Panel =
  | { view: 'billing'; stage: 'review' | 'checking' | 'confirmed'; action: BillingAction }
  | { view: 'gift' }
  | { view: 'withdraw'; done: boolean }

export default function App() {
  const [state, setState] = useState(loadState)
  const [telegram, setTelegram] = useState(getWebApp)
  const [loading, setLoading] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [panel, setPanel] = useState<Panel | null>(null)

  useEffect(() => saveState(state), [state])
  useEffect(() => {
    let mounted = true
    void telegramReady.then((app) => { if (mounted) setTelegram(app) })
    return () => { mounted = false }
  }, [])
  useEffect(() => {
    if (!loading) return
    const timer = window.setTimeout(() => setLoading(false), 1500)
    return () => window.clearTimeout(timer)
  }, [loading])
  useEffect(() => {
    if (panel?.view !== 'billing' || panel.stage !== 'checking') return
    const timer = window.setTimeout(() => {
      const now = Date.now()
      setState((current) => settlePayment(current, panel.action, now))
      setPanel({ ...panel, stage: 'confirmed' })
    }, 900)
    return () => window.clearTimeout(timer)
  }, [panel])

  function update(changes: Partial<CabinetState>) {
    setState((current) => ({ ...current, ...changes }))
    tapFeedback(telegram)
  }

  function navigate(tab: Tab) {
    if (tab === state.tab) return
    update({ tab })
    window.scrollTo(0, 0)
  }

  function open(next: Panel) {
    tapFeedback(telegram)
    setPanel(next)
  }

  const close = () => setPanel(null)
  const { currency, selectedMonths } = state
  const firstName = telegram?.initDataUnsafe?.user?.first_name
  const name = typeof firstName === 'string' && firstName.trim() ? firstName.trim() : 'Гость'

  if (loading) return <Preloader />

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand-row">
          <div className="brand">
            <span className="brand-mark"><Icon name="orbit" size={29} /></span>
            <div><span className="wordmark">орбито<span>.</span></span><span className="brand-tagline">Кабинет подписок</span></div>
          </div>
          <div className="balance">
            <span className="balance-value"><Icon name="wallet" size={17} /><span className="visually-hidden">Баланс: </span>{money(state.balance[currency], currency)}</span>
            <button type="button" aria-label="Пополнить баланс" onClick={() => open({ view: 'billing', stage: 'review', action: { kind: 'topup', currency } })}>
              <Icon name="plus" size={20} />
            </button>
          </div>
        </div>
        <div className="header-meta">
          <span className="kicker header-kicker"><Icon name="sparkle" size={15} /> Центр управления</span>
          {!telegram && <span className="chip demo-chip"><span className="status-dot" />Демо-режим</span>}
        </div>
      </header>

      <Banner />

      <main className="screen" key={state.tab}>
        {state.tab === 'home' && <Home state={state} name={name} onConnect={() => navigate('connect')} onRenew={() => navigate('tariffs')} onGift={() => open({ view: 'gift' })} />}
        {state.tab === 'tariffs' && <Tariffs currency={currency} months={selectedMonths}
          onCurrency={(next) => update({ currency: next })} onSelect={(months) => update({ selectedMonths: months })}
          onPay={() => open({ view: 'billing', stage: 'checking', action: { kind: 'subscription', months: selectedMonths, currency } })} />}
        {state.tab === 'connect' && <Connect state={state} onConnect={() => {
          tapFeedback(telegram)
          setState((current) => ({ ...current, devices: Math.min(DEVICE_LIMIT, current.devices + 1) }))
        }} />}
        {state.tab === 'partners' && <Partners state={state} onWithdraw={() => open({ view: 'withdraw', done: false })} />}
      </main>

      <footer className="app-note">
        <Icon name="info" size={15} />
        {state.tab === 'tariffs' ? 'Сначала баланс, остаток — демо-платёж.' : 'Платежи и ключи имитируются'}
      </footer>
      <TabBar active={state.tab} onChange={navigate} />

      {panel?.view === 'billing' && (
        <Modal title={panel.stage === 'review' ? 'Пополнить баланс' : panel.stage === 'checking' ? 'Проверяем оплату' : 'Подтверждено'} onClose={close} locked={panel.stage === 'checking'}>
          {panel.stage === 'review' && <>
            <p className="modal-description">Добавим {money(billingAmount(panel.action), panel.action.currency)} к демо-балансу. Реального списания не будет.</p>
            <button type="button" className="button button--yellow" onClick={() => open({ ...panel, stage: 'checking' })}>Пополнить</button>
          </>}
          {panel.stage === 'checking' && <>
            <span className="modal-symbol"><span className="spinner" /></span>
            <p className="modal-description" role="status">Обрабатываем демо-платёж.</p>
          </>}
          {panel.stage === 'confirmed' && <>
            <span className="modal-symbol modal-symbol--done"><Icon name="check" size={29} /></span>
            <p className="modal-description" role="status">{panel.action.kind === 'subscription'
              ? `Подписка продлена до ${formatDate(state.expiresAt)}.`
              : `Баланс пополнен на ${money(billingAmount(panel.action), panel.action.currency)}.`}</p>
            <button type="button" className="button button--yellow" onClick={close}>Готово</button>
          </>}
        </Modal>
      )}
      {panel?.view === 'gift' && (
        <Modal title="Подарить подписку" onClose={close}>
          <p className="modal-description">Код на месяц доступа для друга. Это демо-код, он не активирует подписку.</p>
          <CopyField label="Код подарка" value={`ORBITO-GIFT-${state.referralCode.slice(4)}`} action="Скопировать код" />
        </Modal>
      )}
      {panel?.view === 'withdraw' && (
        <Modal title={panel.done ? 'Заявка оформлена' : 'Вывести вознаграждение'} onClose={close}>
          <p className="modal-description" role={panel.done ? 'status' : undefined}>{panel.done
            ? 'Демо-заявка сохранена. Деньги не отправлены.'
            : `К выводу ${money(state.earnings, 'rub')}. Это имитация, деньги не отправляются.`}</p>
          <button type="button" className="button button--yellow" onClick={panel.done ? close : () => {
            update({ earnings: 0 })
            setPanel({ view: 'withdraw', done: true })
          }}>{panel.done ? 'Готово' : 'Подтвердить вывод'}</button>
        </Modal>
      )}
    </div>
  )
}
