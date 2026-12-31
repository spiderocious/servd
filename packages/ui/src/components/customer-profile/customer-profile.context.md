---
name: CustomerProfile
kind: component
status: beta
audience: [owner]
figma: 6338:120568
since: 0.1.0
props:
  - { name: name, type: string, default: undefined }
  - { name: onDelete, type: "() => void", default: undefined }
  - { name: onCopyNumber, type: "() => void", default: undefined }
  - { name: info, type: "CustomerProfileInfo[]", default: undefined }
  - { name: kitchenNote, type: "{ quote: string; meta: string }", default: undefined }
  - { name: staffNotes, type: "CustomerProfileStaffNote[]", default: undefined }
  - { name: onAddNote, type: "(body: string) => void", default: undefined }
  - { name: addingNote, type: boolean, default: false }
  - { name: notesLoading, type: boolean, default: false }
  - { name: headless, type: boolean, default: false }
  - { name: className, type: string, default: undefined }
states: [default, "notes loading", "composer disabled"]
depends_on: [Avatar]
tokens:
  - --color-surface-raised
  - --color-surface-note
  - --color-border-cool
  - --color-brand-primary
  - --color-badge-bg
  - --color-text
  - --color-text-muted
  - --color-text-danger
---

## What it is
The customer "Profile" panel from the detail redesign: avatar + name, Delete / Copy-number actions, a
labelled info list, the aggregated kitchen-note card, and a staff-notes thread with a composer. It is the
fixed right sidebar on desktop and the body of the "Overview" tab on mobile.

## When to use / not use
- Use on the customer detail page (desktop sidebar + mobile Overview).
- Do not use as a generic profile card elsewhere — its info rows and note thread are customer-specific.

## Props
- `name` — guest display name (shows initials in the avatar).
- `onDelete` / `onCopyNumber` — the two header actions.
- `info` — the labelled rows (icon + label + value; `valueBrand` for the phone).
- `kitchenNote` — the aggregated "Notes for the kitchen" summary (quote + meta); omit to hide.
- `staffNotes` + `onAddNote` — the team thread and its composer; `addingNote` disables the send button,
  `notesLoading` shows a placeholder while the thread loads.

## States
- `default` — list + thread shown.
- `notes loading` — the thread area shows "Loading notes…".
- `composer disabled` — send is disabled while a note is in flight or the field is empty.

## Examples
```tsx
import { CustomerProfile } from '@servd/ui'
import { Phone, Calendar, Clock, DiningTable, QrCode } from '@icons'

<CustomerProfile
  name="Chidi Obi"
  onDelete={confirmDelete}
  onCopyNumber={copy}
  info={[
    { icon: <Phone size={16} />, label: 'Phone number', value: '0800 000 0001', valueBrand: true },
    { icon: <Calendar size={16} />, label: 'First visit', value: '2 Oct 2026 · 7:12 PM' },
    { icon: <Clock size={16} />, label: 'Last order', value: 'Today · 7:46 PM' },
    { icon: <DiningTable size={16} />, label: 'Usual table', value: 'Table 4' },
    { icon: <QrCode size={16} />, label: 'Shared at', value: 'Table 4 QR code' },
  ]}
  kitchenNote={{ quote: '“Suya well done, please.”', meta: 'Left on 3 orders · last today' }}
  staffNotes={notes}
  onAddNote={addNote}
/>
```

## Do / Don't
- ✅ Feed it pre-formatted strings (dates, timestamps) and let the screen own data fetching.
- ❌ Fetch inside it or rebuild its rows with raw Tailwind in a screen.
