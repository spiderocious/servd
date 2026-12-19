import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingBag5Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.29639 6.46646L9.88395 4.35669L12.0564 4.63306L14.1838 7.83551L11.4236 9.66895L9.29639 6.46646Z" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M9.39247 6.27435H2.83396L1.68359 13.7517H13.1872L12.4632 9.04532" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M4.55957 6.27413V5.12376C4.55957 3.53545 5.84716 2.24786 7.43547 2.24786C8.52653 2.24786 9.47572 2.85544 9.96303 3.75071C10.0735 3.95369 10.1603 4.17145 10.2196 4.40028" strokeWidth="1.28" stroke="currentColor"/>
    </svg>
  )
}
