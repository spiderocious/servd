import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Box, Button, Center, Input, ServdMark, Stack, Text } from '@servd/ui'
import { ArrowRight, QrCode } from '@icons'
import { QrScanner } from './qr-scanner'

/**
 * @figma-screen Guest · Entry (table code + scan QR)
 * @figma-status no-design (new — guest storefront entry point)
 * @route / (ROUTES.CUSTOMER.LANDING)
 *
 * The guest storefront's front door. A guest arrives here by opening the bare domain (no QR), or is
 * sent here when a code is missing/invalid. Two ways in, both landing on the same `/<code>` menu:
 *   1. Type the table code printed on the table → Go.
 *   2. Tap "Scan QR code" → in-app camera decodes the table QR (QrScanner) → same `/<code>`.
 * Zero Tailwind (guest features/** is lint-ERROR) — composed from @servd/ui primitives.
 */
export function EntryScreen() {
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [scanning, setScanning] = useState(false)

  const goToCode = useCallback(
    (raw: string) => {
      const clean = raw.trim().replace(/^\/+/, '')
      if (!clean) return
      navigate(ROUTES.CUSTOMER.MENU.absPath.replace(':code', encodeURIComponent(clean)))
    },
    [navigate],
  )

  const submit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      goToCode(code)
    },
    [code, goToCode],
  )

  if (scanning) {
    return <QrScanner onScan={(c) => goToCode(c)} onClose={() => setScanning(false)} />
  }

  return (
    <Box bg="page" style={{ minHeight: '100dvh' }}>
      <Center style={{ minHeight: '100dvh', padding: 24 }}>
        <Stack gap={6} align="center" style={{ width: '100%', maxWidth: 360 }}>
          <Stack gap={3} align="center">
            <ServdMark size={40} />
            <Stack gap={1} align="center">
              <Text as="h1" size="xl" weight="semibold" align="center">
                Welcome
              </Text>
              <Text tone="text-muted" align="center">
                Scan the QR code on your table, or enter the table code to see the menu.
              </Text>
            </Stack>
          </Stack>

          <Button variant="primary" leftIcon={<QrCode size={18} />} onClick={() => setScanning(true)} fullWidth>
            Scan QR code
          </Button>

          <Stack gap={2} align="center" style={{ width: '100%' }}>
            <Text size="xs" tone="text-muted">
              or enter the table code
            </Text>
            <form onSubmit={submit} style={{ width: '100%' }}>
              <Stack gap={2} style={{ width: '100%' }}>
                <Input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. A12B34"
                  aria-label="Table code"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                />
                <Button type="submit" variant="secondary" rightIcon={<ArrowRight size={16} />} disabled={!code.trim()} fullWidth>
                  Go to menu
                </Button>
              </Stack>
            </form>
          </Stack>
        </Stack>
      </Center>
    </Box>
  )
}
