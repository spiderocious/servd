import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlayMiniLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.99984 5.65469V10.3452L10.0203 7.99998L5.99984 5.65469ZM5.1678 3.62573L12.1729 7.71205C12.3319 7.80478 12.3856 8.00891 12.2929 8.16791C12.2639 8.21758 12.2226 8.25892 12.1729 8.28792L5.1678 12.3742C5.00878 12.467 4.80467 12.4132 4.71191 12.2542C4.68217 12.2032 4.6665 12.1453 4.6665 12.0863V3.91366C4.6665 3.72956 4.81574 3.58032 4.99984 3.58032C5.05886 3.58032 5.11682 3.59599 5.1678 3.62573Z" fill="currentColor"/>
    </svg>
  )
}
