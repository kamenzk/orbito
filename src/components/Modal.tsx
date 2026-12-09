import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Icon } from './Icons.tsx'

export function Modal({ title, children, onClose, locked = false }: {
  title: string
  children: ReactNode
  onClose: () => void
  locked?: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} className="modal" aria-labelledby="modal-title"
      onClick={(event) => { if (!locked && event.target === event.currentTarget) onClose() }}
      onCancel={(event) => { event.preventDefault(); if (!locked) onClose() }}>
      <div className="modal-inner">
        <div className="modal-heading">
          <h2 id="modal-title" aria-live="polite">{title}</h2>
          <button className="icon-button" type="button" aria-label="Закрыть" onClick={onClose} disabled={locked}>
            <Icon name="cross" size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
