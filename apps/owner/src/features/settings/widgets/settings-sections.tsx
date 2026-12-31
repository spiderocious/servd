import type { ReactNode } from 'react'
import { ROUTES } from '@servd/core'
import type { PermKey, PermSet } from '@servd/cosmos'
import {
  User,
  SlidersHorizontal,
  Receipt,
  CreditCard,
  Banknote,
  Users,
  ShieldUser,
  Lock,
  ClipboardList,
} from '@icons'

const R = ROUTES.OWNER

export interface SettingsSectionLink {
  /** The route this section opens. On desktop it is the tab's path; below 1024px it is the
   * row/detail path (Profile uses its own `settings/profile` path, not the bare index). */
  id: string
  /** Path kept highlighted in the desktop tab bar (equals `id` except Profile, whose tab is the
   * index). Used for the `startsWith` active match. */
  tabId: string
  label: string
  /** Section description shown in the menu-list rows (a description, not a live stat). */
  subtitle: string
  icon: ReactNode
  /** Matched exactly in the tab bar's active check (Profile's path is a prefix of every other). */
  exact?: boolean
  /** Cosmos: the tab appears only for people who hold this permission. */
  perm: PermKey
}

/** The sections this person may open (a tab or menu row they don't hold is simply not there). */
export function visibleSections(held: PermSet): SettingsSectionLink[] {
  return SETTINGS_SECTIONS.filter((s) => held.has(s.perm))
}

/**
 * The eight settings sections, in order. The single source of truth for both the desktop tab bar
 * (`SettingsTabs`) and the ≤1024px stacked menu (`SettingsMenuScreen`). Order matters for the tab
 * bar's longest-first `startsWith` active match.
 */
export const SETTINGS_SECTIONS: SettingsSectionLink[] = [
  {
    id: R.SETTINGS_PROFILE.absPath,
    tabId: R.SETTINGS.absPath,
    label: 'Profile',
    perm: 'settings.tab.profile',
    subtitle: 'Business name, logo and contact',
    icon: <User size={20} />,
    exact: true,
  },
  {
    id: R.SETTINGS_PREFERENCES.absPath,
    tabId: R.SETTINGS_PREFERENCES.absPath,
    label: 'Preferences',
    perm: 'settings.tab.preferences',
    subtitle: 'Currency, language and display',
    icon: <SlidersHorizontal size={20} />,
  },
  {
    id: R.SETTINGS_TAXES.absPath,
    tabId: R.SETTINGS_TAXES.absPath,
    label: 'Taxes',
    perm: 'settings.tab.taxes',
    subtitle: 'Tax rates and charges',
    icon: <Receipt size={20} />,
  },
  {
    id: R.SETTINGS_BILLING.absPath,
    tabId: R.SETTINGS_BILLING.absPath,
    label: 'Billing',
    perm: 'settings.tab.billing',
    subtitle: 'Plan, payment and invoices',
    icon: <CreditCard size={20} />,
  },
  {
    id: R.SETTINGS_PAYOUTS.absPath,
    tabId: R.SETTINGS_PAYOUTS.absPath,
    label: 'Payouts',
    perm: 'settings.tab.payouts',
    subtitle: 'Bank accounts and payout rules',
    icon: <Banknote size={20} />,
  },
  {
    id: R.SETTINGS_STAFF.absPath,
    tabId: R.SETTINGS_STAFF.absPath,
    label: 'Staff',
    perm: 'settings.tab.staff',
    subtitle: 'Team members and invites',
    icon: <Users size={20} />,
  },
  {
    id: R.SETTINGS_ROLES.absPath,
    tabId: R.SETTINGS_ROLES.absPath,
    label: 'Roles & Permissions',
    perm: 'settings.tab.roles',
    subtitle: 'Access levels and permissions',
    icon: <ShieldUser size={20} />,
  },
  {
    id: R.SETTINGS_SECURITY.absPath,
    tabId: R.SETTINGS_SECURITY.absPath,
    label: 'Security',
    perm: 'settings.tab.security',
    subtitle: 'Password and sign-in',
    icon: <Lock size={20} />,
  },
  {
    id: R.SETTINGS_AUDIT.absPath,
    tabId: R.SETTINGS_AUDIT.absPath,
    label: 'Audit log',
    perm: 'settings.tab.audit',
    subtitle: 'Account activity history',
    icon: <ClipboardList size={20} />,
  },
]
