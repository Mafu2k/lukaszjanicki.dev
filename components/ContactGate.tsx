'use client'

import { useEffect, useState } from 'react'
import StatusIcon from './StatusIcon'

interface Props {
  email: string
  labels: { gateWaiting: string; gateDone: string; copy: string; copied: string; copyFailed: string }
}

// Ostatni etap pipeline’u czeka na zatwierdzenie. Zatwierdza go wiadomość:
// kliknięcie adresu albo skopiowanie go.
export default function ContactGate({ email, labels }: Props) {
  const [approved, setApproved] = useState(false)
  const [copy, setCopy] = useState<'idle' | 'done' | 'failed'>('idle')

  useEffect(() => {
    if (copy === 'idle') return
    const t = setTimeout(() => setCopy('idle'), 2200)
    return () => clearTimeout(t)
  }, [copy])

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopy('done')
      setApproved(true)
    } catch {
      setCopy('failed')
    }
  }

  return (
    <div className="gate-wrap">
      <p className="gate" data-approved={approved || undefined}>
        <StatusIcon status={approved ? 'passed' : 'running'} />
        <span className="gate-stage">deploy</span>
        <span className="gate-text" aria-live="polite">
          {approved ? labels.gateDone : labels.gateWaiting}
        </span>
      </p>
      <a className="mail" href={`mailto:${email}`} onClick={() => setApproved(true)}>
        {email}
      </a>
      <button type="button" className="btn" onClick={onCopy}>
        <span aria-live="polite">{copy === 'done' ? labels.copied : copy === 'failed' ? labels.copyFailed : labels.copy}</span>
      </button>
    </div>
  )
}
