import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SwordFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.69859 8.9374L7.05524 11.2947L6.11337 12.2372L7.05644 13.1807L6.1136 14.1235L4.46393 12.4733L2.57807 14.3592L1.63525 13.4164L3.52112 11.5305L1.87096 9.88087L2.81377 8.93807L3.75635 9.88013L4.69859 8.9374ZM1.99922 2L4.36321 2.00223L12.2414 9.88047L13.1846 8.93807L14.1275 9.88087L12.4776 11.5308L14.3632 13.4164L13.4204 14.3592L11.5348 12.4736L9.88484 14.1235L8.94204 13.1807L9.88444 12.2375L2.00105 4.35412L1.99922 2ZM11.6374 2.00007L13.9992 2.00223L14.0005 4.35099L11.2986 7.05207L8.94124 4.6954L11.6374 2.00007Z" fill="currentColor"/>
    </svg>
  )
}
