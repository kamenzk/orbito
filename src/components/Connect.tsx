import { duration, formatDate, money } from '../lib/format.ts'
import { DEVICE_LIMIT } from '../lib/mock.ts'
import type { CabinetState } from '../lib/store.ts'
import { Icon } from './Icons.tsx'
import { CopyField, ScreenHeading } from './UI.tsx'

export function Connect({ state, onConnect }: { state: CabinetState; onConnect: () => void }) {
  const full = state.devices >= DEVICE_LIMIT

  return (
    <>
      <ScreenHeading title="Подключение" description="Один ключ для двух устройств." />

      <section className="card panel" aria-labelledby="key-title">
        <div className="panel-title">
          <span className="mini-tile"><Icon name="key" size={19} /></span>
          <h2 id="key-title">Ключ подключения</h2>
          <span className="chip mock-chip">МОК</span>
        </div>
        <CopyField label="Демо-ключ vless://" value={state.key} action="Скопировать ключ" />
      </section>

      <section className="card panel" aria-labelledby="guide-title">
        <h2 id="guide-title">Быстрый старт</h2>
        <ol className="steps" role="list">
          <li>Скопируйте ключ выше.</li>
          <li><b>Hiddify:</b> «Новый профиль → Из буфера».<br /><b>Streisand:</b> «+ → Импорт из буфера».</li>
          <li>Выберите профиль. Демо-ключ не подключается к сети.</li>
        </ol>
        <button type="button" className="button button--wide" onClick={onConnect} disabled={full}>
          <Icon name={full ? 'check' : 'plus'} size={19} /> {full ? 'Лимит исчерпан' : 'Отметить устройство'}
          <strong className="trailing-icon">{state.devices} / {DEVICE_LIMIT}</strong>
        </button>
      </section>

      <section className="card panel" aria-labelledby="history-title">
        <div className="panel-title">
          <span className="mini-tile"><Icon name="history" size={19} /></span>
          <h2 id="history-title">История платежей</h2>
        </div>
        {state.payments.length > 0 ? (
          <ul className="history" role="list">
            {state.payments.map((item, index) => (
              <li key={`${item.at}-${index}`}>
                <div>
                  <strong>{item.kind === 'topup' ? 'Пополнение баланса' : `Подписка · ${duration(item.months, ['месяц', 'месяца', 'месяцев'])}`}</strong>
                  <time dateTime={new Date(item.at).toISOString()}>{formatDate(item.at)}</time>
                </div>
                <b>{item.kind === 'topup' ? '+' : ''}{money(item.amount, item.currency)}</b>
              </li>
            ))}
          </ul>
        ) : <p className="muted">Пока нет платежей.</p>}
      </section>
    </>
  )
}
