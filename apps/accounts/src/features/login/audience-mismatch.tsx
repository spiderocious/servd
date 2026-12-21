import { Button, Stack, Text } from '@servd/ui'
import { AuthCard } from '../widgets/auth-card'

/**
 * Feature 4 — audience-mismatch interstitial.
 *
 * Shown when `/auth/authorize` returns SV-AUTH-ERR-0125: the signed-in account's role audience doesn't
 * match the app it's trying to open (e.g. a kitchen/waiter staff account opening the owner app, or an
 * owner opening a staff app). The backend doesn't disclose which app the account CAN open (it only
 * says "not this one"), so we explain the mismatch plainly and let them retry with a different account
 * rather than dumping a raw 403. Reloading returns to the email step (query params are preserved).
 */
export function AudienceMismatch({ attemptedApp }: { attemptedApp: string }) {
  return (
    <AuthCard
      title={`This account can’t open ${attemptedApp}`}
      subtitle={`Your account doesn’t have access to ${attemptedApp}.`}
    >
      <Stack gap={5}>
        <Text tone="text-muted" size="body-sm">
          Staff accounts open the Kitchen and Waiter apps; owners open the Owner app. If you think this
          is a mistake, ask your restaurant’s owner to check your role, or sign in with the account that
          has access.
        </Text>
        <Button variant="primary" fullWidth onClick={() => window.location.reload()}>
          Try a different account
        </Button>
      </Stack>
    </AuthCard>
  )
}
