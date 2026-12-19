import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StarSmileFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99957 0.333496L10.8169 4.45578L15.608 5.86136L12.5581 9.81463L12.7018 14.8056L7.99957 13.1266L3.29728 14.8056L3.44103 9.81463L0.391113 5.86136L5.18224 4.45578L7.99957 0.333496ZM6.66623 8.00016H5.3329C5.3329 9.4729 6.5268 10.6668 7.99957 10.6668C9.4277 10.6668 10.5936 9.54416 10.663 8.13323L10.6662 8.00016H9.3329C9.3329 8.73656 8.73597 9.3335 7.99957 9.3335C7.29664 9.3335 6.72077 8.78956 6.6699 8.0997L6.66623 8.00016Z" fill="currentColor"/>
    </svg>
  )
}
