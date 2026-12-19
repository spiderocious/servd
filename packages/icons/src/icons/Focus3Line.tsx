import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Focus3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#focus3line__clip0_6117_23087)">
      <path d="M8.6665 0.666748L8.66717 2.70809C11.0793 3.00918 12.9911 4.92117 13.2919 7.33342H15.3332V8.66675L13.2918 8.66742C12.9908 11.0793 11.0791 12.991 8.66717 13.2921L8.6665 15.3334H7.33317V13.2921C4.92092 12.9913 3.00894 11.0795 2.70784 8.66742L0.666504 8.66675V7.33342H2.70776C3.00858 4.92094 4.9207 3.00883 7.33317 2.70801V0.666748H8.6665ZM7.99984 4.00008C5.7907 4.00008 3.99984 5.79094 3.99984 8.00008C3.99984 10.2092 5.7907 12.0001 7.99984 12.0001C10.209 12.0001 11.9998 10.2092 11.9998 8.00008C11.9998 5.79094 10.209 4.00008 7.99984 4.00008ZM7.99984 6.66675C8.73624 6.66675 9.33317 7.26368 9.33317 8.00008C9.33317 8.73648 8.73624 9.33342 7.99984 9.33342C7.26344 9.33342 6.6665 8.73648 6.6665 8.00008C6.6665 7.26368 7.26344 6.66675 7.99984 6.66675Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="focus3line__clip0_6117_23087">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
