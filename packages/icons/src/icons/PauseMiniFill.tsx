import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PauseMiniFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.99984 4.66667C9.99984 4.29848 10.2983 4 10.6665 4C11.0347 4 11.3332 4.29848 11.3332 4.66667V11.3333C11.3332 11.7015 11.0347 12 10.6665 12C10.2983 12 9.99984 11.7015 9.99984 11.3333V4.66667ZM4.6665 4.66667C4.6665 4.29848 4.96498 4 5.33317 4C5.70136 4 5.99984 4.29848 5.99984 4.66667V11.3333C5.99984 11.7015 5.70136 12 5.33317 12C4.96498 12 4.6665 11.7015 4.6665 11.3333V4.66667Z" fill="currentColor"/>
    </svg>
  )
}
