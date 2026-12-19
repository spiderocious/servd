import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingBag5Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#shoppingbag5fill__clip0_6117_24385)">
      <path d="M5.12785 4.83707C5.12785 3.40383 6.28972 2.24196 7.72297 2.24196C8.51564 2.24196 9.22523 2.59733 9.7013 3.15744L9.77283 2.9004L11.1984 3.08174C10.5566 1.8137 9.2413 0.944397 7.72297 0.944397C5.5731 0.944397 3.83029 2.68721 3.83029 4.83707V5.64805H2.11524L0.667969 15.0553H14.7779L13.9932 9.95527L11.9492 11.313L8.76503 6.5194L9.0077 5.64805H5.12785V4.83707ZM10.4846 3.97192L9.82197 6.35166L12.2214 9.96387L15.3346 7.89594L12.9352 4.28367L10.4846 3.97192Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="shoppingbag5fill__clip0_6117_24385">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
