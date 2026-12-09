import { useEffect, useState } from 'react'
import { Icon } from './Icons.tsx'

export function Banner() {
  const [offline, setOffline] = useState(() => !navigator.onLine)

  useEffect(() => {
    const goOffline = () => setOffline(true)
    const goOnline = () => setOffline(false)
    window.addEventListener('offline', goOffline)
    window.addEventListener('online', goOnline)
    return () => {
      window.removeEventListener('offline', goOffline)
      window.removeEventListener('online', goOnline)
    }
  }, [])

  if (!offline) return null

  return (
    <div className="banner" role="status">
      <Icon name="offline" size={20} />
      <div><strong>Нет интернета</strong><small>Изменения сохраняются на устройстве.</small></div>
    </div>
  )
}
