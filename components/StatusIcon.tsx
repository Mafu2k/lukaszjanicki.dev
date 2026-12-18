export type Status = 'queued' | 'running' | 'passed' | 'failed' | 'skipped' | 'info'

/** Ikona stanu etapu albo pojedynczego testu. Zawsze ukryta przed czytnikami, stan opisuje tekst obok. */
export default function StatusIcon({ status, small }: { status: Status; small?: boolean }) {
  return (
    <span className={`status-icon${small ? ' status-icon--sm' : ''}`} data-status={status} aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        {status === 'passed' ? <path className="si-check" d="M5.5 12.5l4 4L18.5 7.5" /> : null}
        {status === 'failed' ? <path d="M7 7l10 10M17 7L7 17" /> : null}
        {status === 'running' ? <circle className="si-spin" cx="12" cy="12" r="6.5" /> : null}
        {status === 'queued' ? <circle cx="12" cy="12" r="4" /> : null}
        {status === 'skipped' ? <path d="M7 12h10" /> : null}
        {status === 'info' ? <path d="M12 11v6M12 7.2v.1" /> : null}
      </svg>
    </span>
  )
}
