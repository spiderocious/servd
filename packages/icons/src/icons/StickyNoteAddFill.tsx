import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StickyNoteAddFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.6665 0.666687V2.66669H0.666504V4.00002H2.6665V6.00002H3.99984V4.00002H5.99984V2.66669H3.99984V0.666687H2.6665ZM7.33317 3.33335C7.33317 5.54249 5.54231 7.33335 3.33317 7.33335C2.86566 7.33335 2.41688 7.25315 1.99984 7.10575V13.3378C1.99984 13.7034 2.2978 14 2.66534 14H9.33317V10C9.33317 9.63335 9.63317 9.33335 9.99984 9.33335H13.9998V2.66569C13.9998 2.29835 13.7033 2.00002 13.3376 2.00002H7.10557C7.25297 2.41706 7.33317 2.86584 7.33317 3.33335ZM13.9998 10.6667L10.6665 13.998V10.6667H13.9998Z" fill="currentColor"/>
    </svg>
  )
}
