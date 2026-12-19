import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

/**
 * Breakpoint vocabulary — matches the Tailwind defaults the rest of the library uses (`md` = 768px,
 * `lg` = 1024px), so `useBreakpoint()` and the `md:` / `lg:` utility classes agree. `base` is
 * everything below `md` (i.e. phone / narrow).
 */
export type Breakpoint = 'base' | 'md' | 'lg'

const MD = 768
const LG = 1024

function readBreakpoint(): Breakpoint {
  // SSR / non-DOM: assume desktop-ish so the richer layout is the server default.
  if (typeof window === 'undefined') return 'lg'
  const w = window.innerWidth
  if (w >= LG) return 'lg'
  if (w >= MD) return 'md'
  return 'base'
}

/**
 * useBreakpoint — the current breakpoint, updated on resize. For **structural logic** where a CSS
 * `md:` class cannot express the choice: AppShell switching `sidebar ↔ drawer`, DataTable switching
 * `rows ↔ cards`. When a plain Tailwind responsive class works, prefer that (no JS, no reflow cost);
 * reach for this only when you must branch in JS. SSR-safe (defaults to `lg` on the server, then
 * corrects on mount).
 */
export function useBreakpoint(): Breakpoint {
  const [bp, setBp] = useState<Breakpoint>(readBreakpoint)

  useEffect(() => {
    const onResize = () => setBp(readBreakpoint())
    // Correct any SSR/hydration mismatch immediately, then track resizes.
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return bp
}

/**
 * useIsMobile — the common binary: `true` below `md` (768px). Sugar over `useBreakpoint()` for the
 * frequent `mobile vs not` branch (the extraction's Desktop/Mobile component pairs).
 */
export function useIsMobile(): boolean {
  return useBreakpoint() === 'base'
}

export interface ResponsiveProps {
  /** Rendered below `md` (768px) — phone / narrow. */
  mobile: ReactNode
  /** Rendered at `md` and up — tablet / desktop. */
  desktop: ReactNode
}

/**
 * Responsive — render one of two trees by breakpoint, so a screen with a `DesktopX` / `MobileX` pair
 * (the extraction's strongest responsive finding) switches in one place instead of hand-rolling a media
 * query per screen. This is the screen-level counterpart to the JS `useBreakpoint()` hook that AppShell
 * and DataTable use internally.
 *
 * Note: this is a **JS switch** (only one branch is mounted). Use it when the two trees are genuinely
 * different components; for a layout that only *reflows*, prefer Tailwind responsive classes (e.g.
 * `Grid cols={{ base: 1, md: 2 }}`) — cheaper and SSR-stable. On the server it renders `desktop`.
 */
export function Responsive({ mobile, desktop }: Readonly<ResponsiveProps>) {
  const isMobile = useIsMobile()
  return <>{isMobile ? mobile : desktop}</>
}
