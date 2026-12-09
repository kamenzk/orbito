import { tabs } from '../lib/mock.ts'
import type { Tab } from '../lib/mock.ts'
import { Icon } from './Icons.tsx'
import type { IconName } from './Icons.tsx'

const items: Record<Tab, { label: string; icon: IconName }> = {
  home: { label: 'Главная', icon: 'home' },
  tariffs: { label: 'Тарифы', icon: 'layers' },
  connect: { label: 'Подключить', icon: 'link' },
  partners: { label: 'Партнёрам', icon: 'users' },
}

export function TabBar({ active, onChange }: { active: Tab; onChange: (tab: Tab) => void }) {
  return (
    <nav className="tab-bar" aria-label="Разделы кабинета">
      {tabs.map((tab) => (
        <button key={tab} type="button" onClick={() => onChange(tab)} aria-current={tab === active ? 'page' : undefined}>
          <Icon name={items[tab].icon} size={21} />
          <span>{items[tab].label}</span>
        </button>
      ))}
    </nav>
  )
}
