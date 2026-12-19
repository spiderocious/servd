import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FirebaseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.50418 1.00086L2.6665 12.3332L6.31545 3.21097L5.12974 0.901946C4.98276 0.615729 4.55568 0.683259 4.50418 1.00086ZM7.70904 2.87862L2.6665 12.3332L9.22624 4.63275L8.29397 2.88466C8.16957 2.6514 7.83704 2.64939 7.70904 2.87862ZM7.29317 15.2249L2.6665 12.3332L11.5398 3.7769C11.7356 3.59691 12.0554 3.70849 12.0948 3.97384L13.3332 12.3332L8.7065 15.2249C8.27417 15.4951 7.7255 15.4951 7.29317 15.2249Z" fill="currentColor"/>
    </svg>
  )
}
