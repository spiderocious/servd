import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MicOffFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#micofffill__clip0_6117_26639)">
      <path d="M10.9501 11.8927C10.2621 12.2819 9.48957 12.5392 8.66697 12.6301V15.3334H7.33363V12.6301C4.55253 12.3227 2.34432 10.1145 2.03689 7.33342H3.38087C3.70435 9.59495 5.64929 11.3334 8.0003 11.3334C8.70037 11.3334 9.36443 11.1793 9.96043 10.903L8.92697 9.86955C8.63277 9.95455 8.32183 10.0001 8.0003 10.0001C6.15932 10.0001 4.66694 8.50768 4.66694 6.66675V5.60956L0.929199 1.87182L1.87201 0.929015L15.0714 14.1283L14.1285 15.0711L10.9501 11.8927ZM12.9166 10.107L11.955 9.14535C12.294 8.60568 12.5255 7.99168 12.6197 7.33342H13.9636C13.8504 8.35781 13.4793 9.30442 12.9166 10.107ZM10.9774 8.16768L5.124 2.31434C5.70301 1.32853 6.77437 0.666748 8.0003 0.666748C9.84123 0.666748 11.3336 2.15913 11.3336 4.00008V6.66675C11.3336 7.20668 11.2052 7.71661 10.9774 8.16768Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="micofffill__clip0_6117_26639">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
