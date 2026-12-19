import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NoCreditCardFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#nocreditcardfill__clip0_6117_24979)">
      <path d="M13.0574 14L14.1285 15.0711L15.0714 14.1283L1.87201 0.928986L0.929199 1.87179L1.41333 2.35591C1.36435 2.44871 1.33662 2.55445 1.33662 2.66667V4.66667H3.72407L6.39074 7.33333H1.33662V13.3333C1.33662 13.7015 1.6351 14 2.00329 14H13.0574ZM14.67 7.33333V11.8415L10.1618 7.33333H14.67ZM14.67 4.66667H7.49517L4.82851 2H14.0033C14.3715 2 14.67 2.29847 14.67 2.66667V4.66667Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="nocreditcardfill__clip0_6117_24979">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
