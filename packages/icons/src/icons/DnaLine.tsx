import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DnaLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.9998 0.666626C11.9998 1.1437 11.9571 1.58628 11.8768 1.99996H5.48779C5.60905 2.48459 5.79982 2.92185 6.05361 3.33329H11.4536C10.7545 4.87777 9.4579 5.99577 7.99984 7.15109C5.81921 5.42325 3.99984 3.77893 3.99984 0.666626H2.6665C2.6665 4.31079 4.80659 6.30899 6.92404 7.99996C4.80659 9.69096 2.6665 11.6892 2.6665 15.3333H3.99984C3.99984 12.0269 6.05324 10.3773 8.4117 8.52416L8.4729 8.47609C10.7658 6.67483 13.3332 4.65799 13.3332 0.666626H11.9998ZM11.8768 14.0001H5.48779C5.60905 13.5155 5.79982 13.0782 6.05361 12.6668H11.4536C10.9291 11.508 10.0682 10.5892 9.05517 9.71469C9.41064 9.43436 9.76824 9.15669 10.1206 8.87236C11.8438 10.3987 13.3332 12.2933 13.3332 15.3334H11.9998C11.9998 14.8564 11.9571 14.4138 11.8768 14.0001Z" fill="currentColor"/>
    </svg>
  )
}
