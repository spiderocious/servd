import { DEFAULT_QR_STYLE } from '../../helpers/qr-style'
import type { QrStyle } from '../../types/tables'

/** Everything the 3-step New-table flow collects. */
export interface NewTableForm {
  label: string
  areaId: string
  seats: number
  note: string
  /** The menu groups ticked in step 2. Only meaningful once `menuGroupsTouched`. */
  menuGroupIds: string[]
  /** False until the owner changes the ticks — then the table inherits ALL menus instead of pinning the
   * (currently live) default selection, so groups added later still show on it. */
  menuGroupsTouched: boolean
  acceptOrders: boolean
  requireGuestName: boolean
  payTiming: 'before' | 'after'
  qr: QrStyle
}

export function initialNewTableForm(): NewTableForm {
  return {
    label: '',
    areaId: '',
    seats: 4,
    note: '',
    menuGroupIds: [],
    menuGroupsTouched: false,
    acceptOrders: true,
    requireGuestName: false,
    payTiming: 'after',
    qr: { ...DEFAULT_QR_STYLE },
  }
}

/** The three steps, as titled in the design. */
export const NEW_TABLE_STEPS = [
  { label: 'Table details', subtitle: 'Where is this table?' },
  { label: 'Ordering', subtitle: 'How guests order from it' },
  { label: 'QR code', subtitle: 'Style the code guests scan' },
] as const
