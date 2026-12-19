import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DropdownList({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 3.33333V12.6667H8.66683V14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V6H13.3335V3.33333H2.66683ZM13.1382 7.5286L12.6668 7.0572L12.1954 7.5286L10.1954 9.5286L11.1382 10.4714L12.6668 8.9428L14.1954 10.4714L15.1382 9.5286L13.1382 7.5286ZM11.1382 11.5286L12.6668 13.0572L14.1954 11.5286L15.1382 12.4714L13.1382 14.4714L12.6668 14.9428L12.1954 14.4714L10.1954 12.4714L11.1382 11.5286Z" fill="currentColor"/>
    </svg>
  )
}
