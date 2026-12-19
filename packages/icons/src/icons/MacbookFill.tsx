import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MacbookFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.33317 2.67123C1.33317 2.30052 1.63671 2 1.99437 2H14.0053C14.3705 2 14.6665 2.29997 14.6665 2.67123V11.3333H1.33317V2.67123ZM0.666504 12.6667H15.3332V14H0.666504V12.6667Z" fill="currentColor"/>
    </svg>
  )
}
