import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NotificationOffFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#notificationofffill__clip0_6117_26699)">
      <path d="M12.3908 13.3333H2.66694C2.48284 13.3333 2.33361 13.1841 2.33361 13C2.33361 12.9279 2.357 12.8577 2.40027 12.8L2.66694 12.4445V6.66667C2.66694 5.78015 2.88325 4.94413 3.26597 4.20853L0.929199 1.87177L1.87201 0.928955L15.0714 14.1283L14.1285 15.0711L12.3908 13.3333ZM13.3336 10.5239L5.03963 2.22991C5.88663 1.66358 6.9049 1.33336 8.0003 1.33336C10.9458 1.33336 13.3336 3.72118 13.3336 6.66667V10.5239ZM6.33361 14H9.66697C9.66697 14.9205 8.92077 15.6667 8.0003 15.6667C7.07977 15.6667 6.33361 14.9205 6.33361 14Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="notificationofffill__clip0_6117_26699">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
