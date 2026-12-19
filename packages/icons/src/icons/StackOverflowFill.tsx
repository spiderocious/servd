import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StackOverflowFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0008 13.3351V9.77953H13.3342V14.6684H2.66748V9.77953H4.00081V13.3351H12.0008ZM5.06667 9.82393L5.27549 8.5044L11.1668 9.63733L11.0913 10.6947L5.06667 9.82393ZM5.86641 6.80273L6.35513 5.73642L11.6867 8.22446L11.198 9.2908L5.86641 6.80273ZM7.37703 4.18138L8.13229 3.2928L12.6641 7.06933L11.9088 7.95786L7.37703 4.18138ZM10.265 1.42676L13.7749 6.13628L12.8418 6.84713L9.33189 2.13763L10.265 1.42676ZM4.88895 12.4453V11.1124H11.1091V12.4453H4.88895Z" fill="currentColor"/>
    </svg>
  )
}
