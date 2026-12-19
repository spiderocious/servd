import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BreadFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M0.666504 4.66667C0.666504 3.19391 1.86041 2 3.33317 2H4.6665C3.19374 2 1.99984 3.19391 1.99984 4.66667C1.99984 5.65445 2.53664 6.51562 3.33317 6.9764V12.6667C3.33317 13.7713 4.2286 14.6667 5.33317 14.6667H3.99984C2.89527 14.6667 1.99984 13.7713 1.99984 12.6667V6.9764C1.2033 6.51562 0.666504 5.65445 0.666504 4.66667ZM5.33317 14.6667V13.3333C4.96498 13.3333 4.6665 13.0349 4.6665 12.6667V6.08141L4.222 5.9243C3.70324 5.74095 3.33317 5.24617 3.33317 4.66667C3.33317 3.93029 3.93012 3.33333 4.6665 3.33333V2H12.6665C14.1392 2 15.3332 3.19391 15.3332 4.66667C15.3332 5.65445 14.7964 6.51562 13.9998 6.9764V12.6667C13.9998 13.7713 13.1044 14.6667 11.9998 14.6667H5.33317Z" fill="currentColor"/>
    </svg>
  )
}
