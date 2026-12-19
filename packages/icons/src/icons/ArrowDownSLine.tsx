import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowDownSLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99993 8.78077L11.2998 5.48096L12.2426 6.42376L7.99993 10.6664L3.75732 6.42376L4.70013 5.48096L7.99993 8.78077Z" fill="currentColor"/>
    </svg>
  )
}
