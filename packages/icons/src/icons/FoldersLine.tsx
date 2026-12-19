import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FoldersLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.00016 4.66667V2.66667C4.00016 2.29848 4.29864 2 4.66683 2H8.94296L10.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V10.6667C14.6668 11.0349 14.3684 11.3333 14.0002 11.3333H12.0002V13.3333C12.0002 13.7015 11.7017 14 11.3335 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V5.33333C1.3335 4.96515 1.63198 4.66667 2.00016 4.66667H4.00016ZM4.00016 6H2.66683V12.6667H10.6668V11.3333H4.00016V6ZM5.3335 3.33333V10H13.3335V4.66667H9.72403L8.3907 3.33333H5.3335Z" fill="currentColor"/>
    </svg>
  )
}
