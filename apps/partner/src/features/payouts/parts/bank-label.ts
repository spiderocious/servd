/**
 * Display name for a NIP bank code, mirroring the backend's map. Unknown codes fall back to the code
 * (still unambiguous). Used for payout-account labels in the UI.
 */
const BANK_NAMES: Record<string, string> = {
  '044': 'Access Bank',
  '050': 'Ecobank',
  '058': 'GTBank',
  '070': 'Fidelity',
  '011': 'First Bank',
  '214': 'FCMB',
  '221': 'Stanbic IBTC',
  '232': 'Sterling',
  '032': 'Union Bank',
  '033': 'UBA',
  '035': 'Wema',
  '057': 'Zenith',
  '215': 'Unity Bank',
  '076': 'Polaris',
  '082': 'Keystone',
}

export function bankLabel(code: string): string {
  return BANK_NAMES[code] ?? code
}
