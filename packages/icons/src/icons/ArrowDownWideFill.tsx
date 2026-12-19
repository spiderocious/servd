import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowDownWideFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00007 10.4212L13.9787 7.25604L13.3548 6.07764L8.00007 8.91251L2.64534 6.07764L2.02148 7.25604L8.00007 10.4212Z" fill="currentColor"/>
    </svg>
  )
}
