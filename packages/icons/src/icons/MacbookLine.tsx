import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MacbookLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.6665 3.33333V10.6667H13.3332V3.33333H2.6665ZM1.33317 2.67165C1.33317 2.30071 1.63671 2 1.99437 2H14.0053C14.3705 2 14.6665 2.29928 14.6665 2.67165V12H1.33317V2.67165ZM0.666504 12.6667H15.3332V14H0.666504V12.6667Z" fill="currentColor"/>
    </svg>
  )
}
