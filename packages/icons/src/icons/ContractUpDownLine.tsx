import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContractUpDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.86182 3.47162L7.99992 7.6097L12.138 3.47162L11.1951 2.52881L7.99992 5.72407L4.80462 2.52881L3.86182 3.47162ZM12.138 12.5287L7.99998 8.39063L3.86192 12.5287L4.80472 13.4715L7.99998 10.2762L11.1952 13.4715L12.138 12.5287Z" fill="currentColor"/>
    </svg>
  )
}
