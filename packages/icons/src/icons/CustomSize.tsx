import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CustomSize({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33333 2.00001H10V0.333344L12.3333 2.66668L10 5.00001V3.33334H5.33333V5.00001L3 2.66668L5.33333 0.333344V2.00001ZM2 11.3333V4.33334H3.33333V11.3333C3.33333 12.0697 3.93029 12.6667 4.66667 12.6667H11.6667V14H4.66667C3.19391 14 2 12.8061 2 11.3333ZM14 10.6667V6.00001H15.6667L13.3333 3.66668L11 6.00001H12.6667V10.6667H11L13.3333 13L15.6667 10.6667H14Z" fill="currentColor"/>
    </svg>
  )
}
