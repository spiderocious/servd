import { useState } from 'react'
import { GuestNameSheet } from '@servd/ui'

/**
 * The "What's your name?" gate: shown over the menu while the table requires a guest name and none is saved.
 * Owns the draft + inline validation; `onSave` persists (returns false for a blank name).
 */
export function NameGate({ restaurantName, onSave }: Readonly<{ restaurantName?: string; onSave: (name: string) => boolean }>) {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  return (
    <GuestNameSheet
      {...(restaurantName ? { restaurantName } : {})}
      value={value}
      onChange={(v) => {
        setValue(v)
        if (error) setError(null)
      }}
      error={error}
      onSubmit={() => {
        if (!onSave(value)) setError('Please enter your name.')
      }}
    />
  )
}
