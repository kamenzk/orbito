import { useRef, useState } from 'react'
import { Icon } from './Icons.tsx'

export function ScreenHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="screen-heading">
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  )
}

export function CopyField({ label, value, action }: { label: string; value: string; action: string }) {
  const field = useRef<HTMLInputElement>(null)
  const [feedback, setFeedback] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setFeedback('Скопировано в буфер обмена')
    } catch {
      field.current?.focus()
      field.current?.select()
      setFeedback('Текст выделен — скопируйте его вручную.')
    }
  }

  return (
    <div className="copy-field">
      <input ref={field} aria-label={label} spellCheck={false} readOnly value={value} />
      <button type="button" className="button button--yellow" onClick={copy}>
        <Icon name="copy" size={19} />
        {action}
      </button>
      <p className="copy-feedback" role="status">{feedback}</p>
    </div>
  )
}
