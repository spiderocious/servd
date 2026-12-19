import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SpamLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.6665 1.6665L15.3332 7.99984L11.6665 14.3332H4.33317L0.666504 7.99984L4.33317 1.6665H11.6665ZM10.8978 2.99984H5.10191L2.20717 7.99984L5.10191 12.9998H10.8978L13.7925 7.99984L10.8978 2.99984ZM7.33317 9.99984H8.6665V11.3332H7.33317V9.99984ZM7.33317 4.6665H8.6665V8.6665H7.33317V4.6665Z" fill="currentColor"/>
    </svg>
  )
}
