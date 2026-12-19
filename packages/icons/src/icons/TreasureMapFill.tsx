import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TreasureMapFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 3.33325L6.00016 1.33325L10.0002 3.33325L14.2022 1.53239C14.3714 1.45987 14.5674 1.53825 14.6399 1.70746C14.6576 1.74895 14.6668 1.79363 14.6668 1.83877V12.6666L10.0002 14.6666L6.00016 12.6666L1.79814 14.4675C1.62892 14.54 1.43297 14.4616 1.36045 14.2924C1.34266 14.2509 1.3335 14.2062 1.3335 14.1611V3.33325ZM4.00016 7.33325V8.66658H5.3335V7.33325H4.00016ZM6.66683 7.33325V8.66658H8.00016V7.33325H6.66683ZM10.6668 7.29278L9.8419 6.46785L9.13476 7.17498L9.95969 7.99992L9.13476 8.82485L9.8419 9.53199L10.6668 8.70705L11.4918 9.53199L12.1989 8.82485L11.374 7.99992L12.1989 7.17498L11.4918 6.46785L10.6668 7.29278Z" fill="currentColor"/>
    </svg>
  )
}
