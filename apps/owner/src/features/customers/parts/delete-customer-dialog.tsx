import { ConfirmDialog } from '@servd/ui'

/** Confirm removing a customer's PII. Their orders stay in reports, anonymised. */
export function DeleteCustomerDialog({
  open,
  loading,
  onConfirm,
  onCancel,
}: Readonly<{ open: boolean; loading: boolean; onConfirm: () => void; onCancel: () => void }>) {
  return (
    <ConfirmDialog
      open={open}
      danger
      loading={loading}
      title="Delete customer?"
      description="This removes their name and phone number. Their past orders stay in your reports without them. This can't be undone."
      confirmLabel="Delete customer"
      cancelLabel="Cancel"
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  )
}
