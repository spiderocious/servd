import { Box, Button, Center, Row, Spacer, Spinner, Text, useBreakpoint } from '@servd/ui'
import { AlertCircle, CheckCircle2, QrCode, X } from '@icons'
import type { SaveState } from '../../utils/use-table-draft'

export interface DetailsHeaderProps {
  tag: string
  name: string
  saveState: SaveState
  saveError: string | null
  onClose: () => void
}

function SaveStatus({ state, error }: Readonly<{ state: SaveState; error: string | null }>) {
  if (state === 'saving') {
    return (
      <Row gap={2} align="center" role="status">
        <Spinner size="sm" />
        <Text size="sm" tone="text-muted">
          Saving…
        </Text>
      </Row>
    )
  }
  if (state === 'error') {
    return (
      <Row gap={2} align="center" role="alert" title={error ?? undefined}>
        <AlertCircle size={16} aria-hidden="true" />
        <Text size="sm" tone="text-danger">
          Couldn’t save
        </Text>
      </Row>
    )
  }
  return (
    <Row gap={2} align="center" role="status">
      <CheckCircle2 size={16} aria-hidden="true" />
      <Text size="sm" tone="text-muted">
        Changes saved
      </Text>
    </Row>
  )
}

/** The details modal's header row (Figma 198:50073): "Tables & QR › [T4] Table 4", the autosave status and
 * a close button. On phone the breadcrumb collapses to the table's tag + name. */
export function DetailsHeader({ tag, name, saveState, saveError, onClose }: Readonly<DetailsHeaderProps>) {
  const isPhone = useBreakpoint() === 'base'
  return (
    <Row gap={3} align="center" style={{ padding: isPhone ? '16px 16px 8px' : '20px 24px 8px' }}>
      {isPhone ? null : (
        <>
          <Center style={{ width: 28, height: 28, borderRadius: 7, backgroundColor: 'var(--color-badge-bg)', color: 'var(--color-brand)' }}>
            <QrCode size={16} aria-hidden="true" />
          </Center>
          <Text size="base">Tables &amp; QR</Text>
          <Text size="base" tone="text-muted" aria-hidden="true">
            ›
          </Text>
        </>
      )}
      <Box bg="brand" style={{ borderRadius: 6, padding: '2px 6px' }}>
        <Text as="span" size="body-sm" style={{ color: 'var(--color-text-on-dark)' }}>
          {tag}
        </Text>
      </Box>
      <Text size="base" truncate style={{ flex: 1, minWidth: 0 }}>
        {name}
      </Text>
      <Spacer grow />
      <SaveStatus state={saveState} error={saveError} />
      <Button variant="ghost" iconOnly aria-label="Close" onClick={onClose}>
        <X size={20} aria-hidden="true" />
      </Button>
    </Row>
  )
}
