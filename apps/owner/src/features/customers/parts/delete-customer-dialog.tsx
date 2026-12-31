import { ConfirmDialog } from '@servd/ui'

/**
 * Confirm removing a customer (Figma 6340:125369). Modal on desktop, bottom sheet on mobile.
 * Title "Delete {name}?", "Keep" to cancel, a red "Delete customer" to confirm. Their past orders
 * stay in sales reports, anonymised.
 */
export function DeleteCustomerDialog({
  open,
  name,
  loading,
  onConfirm,
  onCancel,
}: Readonly<{
  open: boolean
  name: string
  loading: boolean
  onConfirm: () => void
  onCancel: () => void
}>) {
  return (
    <ConfirmDialog
      open={open}
      danger
      loading={loading}
      title={`Delete ${name}?`}
      description="This removes their phone number, notes and visit history from Servd. Their past orders stay in your sales reports. You can't undo this."
      confirmLabel="Delete customer"
      cancelLabel="Keep"
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  )
}
