import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FacebookBoxLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33333 12.6667H12.6667V3.33333H3.33333V12.6667H8V9.33333H6.66667V8H8V6.8972C8 6.0057 8.0928 5.68241 8.26713 5.35649C8.44147 5.03056 8.6972 4.77477 9.02313 4.60047C9.27827 4.46403 9.5948 4.38168 10.1478 4.34636C10.3673 4.33234 10.6514 4.35022 11 4.4V5.66667H10.6667C10.0551 5.66667 9.8028 5.69555 9.65193 5.77622C9.5584 5.82626 9.49293 5.89172 9.44287 5.98529C9.3622 6.13612 9.33333 6.28569 9.33333 6.8972V8H11L10.6667 9.33333H9.33333V12.6667ZM2.66667 2H13.3333C13.7015 2 14 2.29848 14 2.66667V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2Z" fill="currentColor"/>
    </svg>
  )
}
