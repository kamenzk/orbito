import { money } from '../lib/format.ts'
import type { CabinetState } from '../lib/store.ts'
import { Icon, Planet } from './Icons.tsx'
import { CopyField, ScreenHeading } from './UI.tsx'

export function Partners({ state, onWithdraw }: { state: CabinetState; onWithdraw: () => void }) {
  const referral = new URL(window.location.pathname, window.location.origin)
  referral.searchParams.set('demo', '1')
  referral.searchParams.set('ref', state.referralCode)

  return (
    <>
      <ScreenHeading title="Партнёрам" description="Приглашайте друзей на орбиту." />

      <section className="card partner-card" aria-labelledby="partner-rate">
        <span className="kicker"><Icon name="sparkle" size={15} /> Партнёрская программа</span>
        <h2 id="partner-rate">30%</h2>
        <p>с каждой оплаты<br />приглашённого друга</p>
        <Planet className="partner-planet" />
      </section>

      <div className="metric-grid">
        <section className="card metric">
          <h2><Icon name="users" size={17} /> Приглашено</h2>
          <strong>{state.invited}</strong>
        </section>
        <section className="card metric">
          <h2><Icon name="wallet" size={17} /> К выводу</h2>
          <strong>{money(state.earnings, 'rub')}</strong>
        </section>
      </div>

      <section className="card panel" aria-labelledby="ref-title">
        <div className="panel-title">
          <span className="mini-tile"><Icon name="link" size={19} /></span>
          <h2 id="ref-title">Реферальная ссылка</h2>
        </div>
        <CopyField label="Реферальная ссылка" value={referral.href} action="Скопировать ссылку" />
      </section>

      <button type="button" className="button button--wide" onClick={onWithdraw} disabled={state.earnings === 0}>
        <Icon name="diagonal" /> Вывести <strong className="trailing-icon">{money(state.earnings, 'rub')}</strong>
      </button>
    </>
  )
}
