import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EditCircleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.0839 2.08559L6.19446 6.97499L6.1994 9.80645L9.02483 9.80152L13.9123 4.91401C14.3943 5.83617 14.6668 6.88512 14.6668 7.99772C14.6668 11.6797 11.682 14.6644 8.00016 14.6644C4.31826 14.6644 1.3335 11.6797 1.3335 7.99772C1.3335 4.31583 4.31826 1.33105 8.00016 1.33105C9.11276 1.33105 10.1617 1.60361 11.0839 2.08559ZM13.657 1.39806L14.5998 2.34087L8.47156 8.46912L7.53043 8.47079L7.52876 7.52632L13.657 1.39806Z" fill="currentColor"/>
    </svg>
  )
}
