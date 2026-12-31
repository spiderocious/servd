import { useState } from 'react'
import { GuestDetailsSheet } from '@servd/ui'
import { cleanGuestPhone, isValidGuestEmail, isValidGuestPhone } from '../../../data/use-guest-details'

/**
 * The "Can we take your details?" gate: shown over the menu while the table asks for guest details and the
 * guest hasn't answered yet. Collects name + phone (both optional); validates the phone inline; `onSave`
 * persists whatever was shared, `onSkip` continues without sharing. Sprint 019 F3.
 *
 * @figma-key guest.details-gate
 */
export function GuestDetailsGate({
  restaurantName,
  onSave,
  onSkip,
}: Readonly<{
  restaurantName?: string
  onSave: (name: string, phone: string, email: string) => void
  onSkip: () => void
}>) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [phoneError, setPhoneError] = useState<string | null>(null)
  const [emailError, setEmailError] = useState<string | null>(null)

  return (
    <GuestDetailsSheet
      {...(restaurantName ? { restaurantName } : {})}
      name={name}
      onNameChange={setName}
      phone={phone}
      onPhoneChange={(v) => {
        setPhone(v)
        if (phoneError) setPhoneError(null)
      }}
      phoneError={phoneError}
      email={email}
      onEmailChange={(v) => {
        setEmail(v)
        if (emailError) setEmailError(null)
      }}
      emailError={emailError}
      onSubmit={() => {
        const cleaned = cleanGuestPhone(phone)
        if (!isValidGuestPhone(cleaned)) {
          setPhoneError('Enter a valid phone number, or leave it blank.')
          return
        }
        if (!isValidGuestEmail(email)) {
          setEmailError('Enter a valid email, or leave it blank.')
          return
        }
        onSave(name, phone, email)
      }}
      onSkip={onSkip}
    />
  )
}
