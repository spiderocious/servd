import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PictureInPictureExitLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0002 2C14.3684 2 14.6668 2.29848 14.6668 2.66667V7.33333H13.3335V3.33333H2.66683V12.6667H6.66683V14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002ZM14.0002 8.66667C14.3684 8.66667 14.6668 8.96513 14.6668 9.33333V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H8.66683C8.29863 14 8.00016 13.7015 8.00016 13.3333V9.33333C8.00016 8.96513 8.29863 8.66667 8.66683 8.66667H14.0002ZM13.3335 10H9.3335V12.6667H13.3335V10ZM7.66683 4.66667L6.3049 6.02874L7.8049 7.5286L6.8621 8.4714L5.36224 6.9714L4.00016 8.33333V4.66667H7.66683Z" fill="currentColor"/>
    </svg>
  )
}
