import { useEffect, useRef, useState } from 'react'
import { AppearancePicker, Button, Drawer } from '@servd/ui'
import { Sun, Moon } from '@icons'
import { useTheme } from '../../../app/theme/theme-provider'

/**
 * The guest storefront's appearance control (Figma 2036:1374): a sun/moon trigger in the header that
 * opens the Light / Dark / System chooser — a **bottom sheet on mobile**, a **popover anchored under
 * the button on desktop** (per the Figma component note). Replaces the old binary toggle button; the
 * chooser writes the guest's preference through `useTheme().setPreference`.
 */
export function AppearanceControl({ isDesktop }: { isDesktop: boolean }) {
  const { theme, preference, setPreference } = useTheme()
  const [open, setOpen] = useState(false)
  const anchorRef = useRef<HTMLDivElement>(null)

  // Desktop popover: close on outside click / Escape.
  useEffect(() => {
    if (!open || !isDesktop) return
    const onDown = (e: MouseEvent) => {
      if (anchorRef.current && !anchorRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, isDesktop])

  const trigger = (
    <Button
      variant="ghost"
      size="sm"
      iconOnly
      onClick={() => setOpen((v) => !v)}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-label="Appearance"
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </Button>
  )

  if (isDesktop) {
    return (
      <div ref={anchorRef} style={{ position: 'relative' }}>
        {trigger}
        {open ? (
          <div
            role="dialog"
            aria-label="Appearance"
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              right: 0,
              width: 300,
              zIndex: 60,
              padding: 12,
              borderRadius: 16,
              backgroundColor: 'var(--color-panel-bg)',
              border: '1px solid var(--color-border-subtle)',
              boxShadow: '0 12px 32px rgba(0,0,0,0.16)',
            }}
          >
            <AppearancePicker
              value={preference}
              onChange={(c) => {
                setPreference(c)
                setOpen(false)
              }}
              header="none"
            />
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <>
      {trigger}
      <Drawer open={open} direction="bottom" onClose={() => setOpen(false)}>
        <AppearancePicker
          value={preference}
          onChange={(c) => {
            setPreference(c)
            setOpen(false)
          }}
          header="sheet"
          onClose={() => setOpen(false)}
        />
      </Drawer>
    </>
  )
}
