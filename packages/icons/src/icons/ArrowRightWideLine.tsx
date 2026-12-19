import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightWideLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.4212 8.00007L7.25602 2.02148L6.07764 2.64534L8.91249 8.00007L6.07764 13.3548L7.25602 13.9787L10.4212 8.00007Z" fill="currentColor"/>
    </svg>
  )
}
