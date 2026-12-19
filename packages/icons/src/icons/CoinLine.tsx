import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CoinLine({ size = 16, ...props }: Readonly<IconProps>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M8.00327 2.66853C12.0533 2.66853 15.3366 4.45939 15.3366 6.66853V9.33519C15.3366 11.5443 12.0533 13.3352 8.00327 13.3352C4.0255 13.3352 0.787429 11.6077 0.673049 9.45313L0.669922 9.33519V6.66853C0.669922 4.45939 3.95317 2.66853 8.00327 2.66853ZM8.00327 10.6685C5.52296 10.6685 3.33025 9.99686 2.00311 8.96886L2.00326 9.33519C2.00326 10.59 4.59168 12.0019 8.00327 12.0019C11.3437 12.0019 13.8951 10.6482 13.9999 9.41379L14.0033 9.33519L14.0041 8.96833C12.677 9.99666 10.484 10.6685 8.00327 10.6685ZM8.00327 4.00187C4.59168 4.00187 2.00326 5.41373 2.00326 6.66853C2.00326 7.92333 4.59168 9.33519 8.00327 9.33519C11.4149 9.33519 14.0033 7.92333 14.0033 6.66853C14.0033 5.41373 11.4149 4.00187 8.00327 4.00187Z" fill="currentColor"/>
    </svg>
  )
}
