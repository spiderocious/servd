import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderReceivedLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 8.66667H13.3335V4.66667H7.72403L6.39069 3.33333H2.66683V12.6667H8.66683V14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V8.66667ZM13.3335 11.3333H15.3335V12.6667H13.3335V15L10.0002 12L13.3335 9V11.3333Z" fill="currentColor"/>
    </svg>
  )
}
