import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RemixiconFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.0199 11.6861L13.3338 14.0001H2.00049V2.66675H9.11157V2.67195C9.18523 2.66849 9.2593 2.66675 9.33384 2.66675C9.3641 2.66675 9.39437 2.66703 9.4245 2.66761C9.36517 2.91449 9.33384 3.17456 9.33384 3.44453C9.33384 4.99027 10.677 6.33341 12.4449 6.33341C12.9279 6.33341 13.391 6.2023 13.7996 5.97486C13.9302 6.40473 14.0005 6.86088 14.0005 7.33341C14.0005 9.31621 12.7639 11.0101 11.0199 11.6861ZM12.3338 5.00008C11.4134 5.00008 10.6672 4.25389 10.6672 3.33341C10.6672 2.41294 11.4134 1.66675 12.3338 1.66675C13.2543 1.66675 14.0005 2.41294 14.0005 3.33341C14.0005 4.25389 13.2543 5.00008 12.3338 5.00008Z" fill="currentColor"/>
    </svg>
  )
}
