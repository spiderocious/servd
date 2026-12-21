import { useEffect, useRef } from 'react'
import { AppearancePicker, Drawer } from '@servd/ui'
import { useTheme } from '../../../app/theme/theme-provider'

/**
 * The storefront's appearance chooser (Figma 2036:1374 sheet · 2036:5534 popover): Light / Dark / System.
 * A **bottom sheet on phone**, a **popover under the header's theme button on desktop**. The trigger lives
 * in the header, so this is controlled — render it with `open` and it draws the right surface; picking an
 * option writes the guest's preference through `useTheme()` and closes it.
 */
export function AppearanceControl({
  open,
  isDesktop,
  onClose,
}: Readonly<{ open: boolean; isDesktop: boolean; onClose: () => void }>) {
  const { preference, setPreference } = useTheme()
  const panelRef = useRef<HTMLDivElement>(null)

  // Desktop popover: close on outside click / Escape. (The theme button itself toggles, so clicks on it
  // are treated as inside via its own handler — it sits outside this panel but calls onClose itself.)
  useEffect(() => {
    if (!open || !isDesktop) return
    const onDown = (e: MouseEvent) => {
      const el = panelRef.current
      const target = e.target as Node
      if (el && !el.contains(target) && !(target as Element).closest?.('[aria-label="Appearance"]')) onClose()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, isDesktop, onClose])

  const picker = (header: 'popover' | 'sheet') => (
    <AppearancePicker
      value={preference}
      onChange={(choice) => {
        setPreference(choice)
        onClose()
      }}
      header={header}
      onClose={onClose}
    />
  )

  if (isDesktop) {
    if (!open) return null
    return (
      <div
        ref={panelRef}
        role="dialog"
        aria-label="Appearance options"
        style={{
          backgroundColor: 'var(--color-panel-bg)',
          position: 'absolute',
          top: 'calc(100% + 8px)',
          right: 0,
          width: 364,
          zIndex: 60,
          padding: 16,
          borderRadius: 24,
          boxShadow: '0 12px 32px rgba(0,0,0,0.16)',
          border: '1px solid var(--color-border-subtle)',
        }}
      >
        {picker('popover')}
      </div>
    )
  }

  return (
    <Drawer open={open} direction="bottom" onClose={onClose}>
      {picker('sheet')}
    </Drawer>
  )
}
