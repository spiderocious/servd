import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Css3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33354 2L2.9002 4.22667H11.9602L11.6669 5.66667H2.61354L2.17354 7.88667H11.2336L10.7269 10.4267L7.07356 11.6333L3.90687 10.4267L4.12687 9.33333H1.9002L1.37354 12L6.60687 14L12.6402 12L13.4402 7.98L13.6002 7.17333L14.6269 2H3.33354Z" fill="currentColor"/>
    </svg>
  )
}
