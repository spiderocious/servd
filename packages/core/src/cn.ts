import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge class names with Tailwind-aware conflict resolution.
 * Ported verbatim from the old frontend `shared/utils/cn.ts`.
 * Lives in @servd/core because it is pure (no React, no DOM) and is used by @servd/ui.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
