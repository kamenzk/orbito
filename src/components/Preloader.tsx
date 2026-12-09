import { Rocket } from './Icons.tsx'

export function Preloader() {
  return (
    <div className="preloader" role="status" aria-label="Загружаем кабинет">
      <span className="preloader-orbit"><Rocket className="preloader-rocket" /></span>
      <strong>орбито<span>.</span></strong>
      <span className="kicker">Готовимся к старту</span>
      <span className="preloader-track" />
    </div>
  )
}
