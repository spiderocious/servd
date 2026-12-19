import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlayListLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#playlistline__clip0_6117_26765)">
      <path d="M1.3335 12.0001H8.00016V13.3334H1.3335V12.0001ZM1.3335 7.33341H10.6668V8.66675H1.3335V7.33341ZM1.3335 2.66675H14.6668V4.00008H1.3335V2.66675ZM12.6668 10.1139V6.00008H16.0002V7.33341H14.0002V12.0001C14.0002 13.1047 13.1048 14.0001 12.0002 14.0001C10.8956 14.0001 10.0002 13.1047 10.0002 12.0001C10.0002 10.8955 10.8956 10.0001 12.0002 10.0001C12.2339 10.0001 12.4583 10.0402 12.6668 10.1139ZM12.0002 12.6667C12.3684 12.6667 12.6668 12.3683 12.6668 12.0001C12.6668 11.6319 12.3684 11.3334 12.0002 11.3334C11.632 11.3334 11.3335 11.6319 11.3335 12.0001C11.3335 12.3683 11.632 12.6667 12.0002 12.6667Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="playlistline__clip0_6117_26765">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
