import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { apiClient, EP, tokenStore } from '@servd/api'
import type { PartnerView } from '../api/types'

/**
 * The partner app's auth store. A separate aud:partner realm: one opaque session token, no refresh
 * (OTP re-login on expiry). The token lives in `tokenStore`'s partner slot so `apiClient` sends it on
 * `/partner/*`, and is persisted to localStorage so a reload keeps the partner signed in until the
 * token expires (a 401 bounces to login).
 */

const PARTNER_TOKEN_KEY = 'servd.partnerToken'

interface PartnerAuthValue {
  partner: PartnerView | null
  loading: boolean
  authenticated: boolean
  signIn(token: string, partner: PartnerView): void
  signOut(): void
}

const PartnerAuthContext = createContext<PartnerAuthValue>({
  partner: null,
  loading: true,
  authenticated: false,
  signIn: () => {},
  signOut: () => {},
})

export function PartnerAuthProvider({ children }: { children: ReactNode }) {
  const [partner, setPartner] = useState<PartnerView | null>(null)
  const [loading, setLoading] = useState(true)

  const signIn = useCallback((token: string, next: PartnerView) => {
    tokenStore.setPartnerToken(token)
    localStorage.setItem(PARTNER_TOKEN_KEY, token)
    setPartner(next)
  }, [])

  const signOut = useCallback(() => {
    tokenStore.clearPartner()
    localStorage.removeItem(PARTNER_TOKEN_KEY)
    setPartner(null)
  }, [])

  // Session restore: a persisted token survived a reload. Put it back and fetch /partner/me (a 401
  // clears it).
  useEffect(() => {
    const token = localStorage.getItem(PARTNER_TOKEN_KEY)
    if (!token) {
      setLoading(false)
      return
    }
    tokenStore.setPartnerToken(token)
    apiClient
      .get<PartnerView>(EP.PARTNER_ME)
      .then((me) => setPartner(me))
      .catch(() => {
        tokenStore.clearPartner()
        localStorage.removeItem(PARTNER_TOKEN_KEY)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <PartnerAuthContext.Provider
      value={{ partner, loading, authenticated: partner !== null, signIn, signOut }}
    >
      {children}
    </PartnerAuthContext.Provider>
  )
}

export function usePartnerAuth(): PartnerAuthValue {
  return useContext(PartnerAuthContext)
}
