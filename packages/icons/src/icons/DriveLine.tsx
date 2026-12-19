import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DriveLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.06511 4.10006L2.87356 9.6287L4.0433 11.6497L7.23363 6.12394L6.06511 4.10006ZM5.19817 12.3161H11.5769L12.7443 10.2933H6.36601L5.19817 12.3161ZM12.7408 8.95996L9.5503 3.43331H7.21976L10.4106 8.95996H12.7408ZM5.68016 2.09998H10.3202L14.6668 9.62956L12.3468 13.6494H3.66016L1.3335 9.62956L5.68016 2.09998ZM8.00343 7.4573L7.13583 8.95996H8.87096L8.00343 7.4573Z" fill="currentColor"/>
    </svg>
  )
}
