import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BlurOffFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#blurofffill__clip0_6117_22941)">
      <path d="M3.62176 4.56212L0.929199 1.86955L1.87201 0.926745L15.0714 14.1261L14.1285 15.0689L12.1026 13.043C9.7505 15.2494 6.05457 15.2041 3.75763 12.9071C1.46069 10.6102 1.41539 6.91425 3.62176 4.56212ZM5.4957 2.68377L8.0003 0.179199L12.2429 4.42184C13.9668 6.14568 14.4224 8.65745 13.6098 10.7979L5.4957 2.68377Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="blurofffill__clip0_6117_22941">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
