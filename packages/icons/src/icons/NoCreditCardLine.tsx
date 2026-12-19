import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NoCreditCardLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#nocreditcardline__clip0_6117_24981)">
      <path d="M13.0574 14L14.1285 15.0711L15.0714 14.1283L1.87201 0.928986L0.929199 1.87179L1.41333 2.35591C1.36435 2.44871 1.33662 2.55445 1.33662 2.66667V13.3333C1.33662 13.7015 1.6351 14 2.00329 14H13.0574ZM11.7241 12.6667H2.66995V8H7.05743L11.7241 12.6667ZM4.39074 5.33333H2.66995V3.61255L4.39074 5.33333ZM14.67 2.66667V11.8415L13.3366 10.5081V8H10.8285L8.16183 5.33333H13.3366V3.33333H6.16184L4.82851 2H14.0033C14.3715 2 14.67 2.29847 14.67 2.66667Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="nocreditcardline__clip0_6117_24981">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
