import { Box, Button, Grid, Stack, Text } from '@servd/ui'
import type { CustomerHeader } from '../types/customers'
import { formatWhen } from '../helpers/format-when'

/** Detail tab · Details (Figma 6329:119439): the Contact card + the Privacy card (with delete). */
export function DetailsTab({
  customer,
  onDelete,
}: Readonly<{ customer: CustomerHeader; onDelete: () => void }>) {
  return (
    <Grid cols={{ base: 1, md: 2 }} gap={4}>
      <Box p={5} radius="card" border="border">
        <Stack gap={3}>
          <Text size="xs" tone="text-muted">
            CONTACT
          </Text>
          <Stack gap={1}>
            <Text weight="medium">{customer.name || '—'}</Text>
            <Text>{customer.phone}</Text>
            <Text tone="text-muted">
              First visit · {formatWhen(customer.firstVisit)}
              {customer.firstVisitTable ? ` at ${customer.firstVisitTable}` : ''}
            </Text>
            <Text tone="text-muted">Shared through · Ask for guest details</Text>
          </Stack>
        </Stack>
      </Box>

      <Box p={5} radius="card" border="border">
        <Stack gap={3}>
          <Text size="xs" tone="text-muted">
            PRIVACY
          </Text>
          <Text tone="text-muted">
            Shared by the guest when ordering. Only your restaurant can see these details.
          </Text>
          <Text tone="text-muted">
            Deleting removes their name and phone number. Their past orders stay in your reports
            without them.
          </Text>
          <Box>
            {/* Figma renders the Privacy-card delete as a destructive text link (the header keeps the
                filled Delete button). ghost = transparent; the destructive-toned label gives the link look. */}
            <Button variant="ghost" size="sm" onClick={onDelete}>
              <Text as="span" tone="text-danger" weight="medium">
                Delete customer
              </Text>
            </Button>
          </Box>
        </Stack>
      </Box>
    </Grid>
  )
}
