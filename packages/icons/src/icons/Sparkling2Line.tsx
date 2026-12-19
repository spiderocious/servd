import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Sparkling2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#sparkling2line__clip0_6117_27838)">
      <path d="M11.3338 0.805664L12.213 2.45422L13.8615 3.33344L12.213 4.21267L11.3338 5.86122L10.4545 4.21267L8.806 3.33344L10.4545 2.45422L11.3338 0.805664ZM7.11153 6.22233L10.4449 8.0001L7.11153 9.7779L5.33377 13.1112L3.55599 9.7779L0.222656 8.0001L3.55599 6.22233L5.33377 2.889L7.11153 6.22233ZM7.61153 8.0001L6.12603 7.20783L5.33377 5.72233L4.54149 7.20783L3.05599 8.0001L4.54149 8.79236L5.33377 10.2779L6.12603 8.79236L7.61153 8.0001ZM13.1115 10.889L12.0005 8.8057L10.8893 10.889L8.806 12.0001L10.8893 13.1112L12.0005 15.1946L13.1115 13.1112L15.1949 12.0001L13.1115 10.889Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="sparkling2line__clip0_6117_27838">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
