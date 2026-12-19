import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuAddFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12 10.0001L11.9993 12.0001H14V13.3334H11.9993L12 15.3334H10.6667L10.666 13.3334H8.66667V12.0001H10.666L10.6667 10.0001H12ZM7.33333 12.0001V13.3334H2V12.0001H7.33333ZM14 7.33342V8.66675H2V7.33342H14ZM14 2.66675V4.00008H2V2.66675H14Z" fill="currentColor"/>
    </svg>
  )
}
