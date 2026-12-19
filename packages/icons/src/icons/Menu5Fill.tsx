import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Menu5Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12 12.0001V13.3334H4V12.0001H12ZM14 7.33342V8.66675H2V7.33342H14ZM12 2.66675V4.00008H4V2.66675H12Z" fill="currentColor"/>
    </svg>
  )
}
