import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BreadLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33317 2C1.86041 2 0.666504 3.19391 0.666504 4.66667C0.666504 5.65445 1.2033 6.51562 1.99984 6.9764V12.6667C1.99984 13.7713 2.89527 14.6667 3.99984 14.6667H11.9998C13.1044 14.6667 13.9998 13.7713 13.9998 12.6667V6.9764C14.7964 6.51562 15.3332 5.65445 15.3332 4.66667C15.3332 3.19391 14.1392 2 12.6665 2H3.33317ZM4.6665 13.3333C4.29832 13.3333 3.99984 13.0349 3.99984 12.6667V6.08141L3.55534 5.9243C3.03657 5.74095 2.6665 5.24617 2.6665 4.66667C2.6665 3.93029 3.26346 3.33333 3.99984 3.33333H12.6665C13.4029 3.33333 13.9998 3.93029 13.9998 4.66667C13.9998 5.24617 13.6298 5.74095 13.111 5.9243L12.6665 6.08141V12.6667C12.6665 13.0349 12.368 13.3333 11.9998 13.3333H4.6665Z" fill="currentColor"/>
    </svg>
  )
}
