import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftSLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.2191 8.00047L10.519 11.3003L9.57616 12.2431L5.3335 8.00047L9.57616 3.75781L10.519 4.70062L7.2191 8.00047Z" fill="currentColor"/>
    </svg>
  )
}
