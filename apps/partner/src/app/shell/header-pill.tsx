interface HeaderPillProps {
  label: string
  onClick: () => void
}

/** A small secondary pill button for the onboarding header's trailing action (Log in / Become a partner). */
export function HeaderPill({ label, onClick }: Readonly<HeaderPillProps>) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        border: '1px solid var(--color-border)',
        background: 'var(--color-panel)',
        borderRadius: 999,
        padding: '9px 16px',
        font: 'inherit',
        fontSize: 14,
        fontWeight: 500,
        color: 'var(--color-text)',
        cursor: 'pointer',
      }}
    >
      {label}
    </button>
  )
}
