import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftWideFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.5791 8.00007L8.74424 2.02148L9.92263 2.64534L7.08777 8.00007L9.92263 13.3548L8.74424 13.9787L5.5791 8.00007Z" fill="currentColor"/>
    </svg>
  )
}
