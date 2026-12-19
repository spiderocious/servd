import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Notification4Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0002 6.66658C12.0002 4.45745 10.2093 2.66659 8.00016 2.66659C5.79102 2.66659 4.00016 4.45745 4.00016 6.66658V11.9999H12.0002V6.66658ZM13.3335 12.4444L13.6002 12.7999C13.7106 12.9472 13.6808 13.1561 13.5335 13.2666C13.4758 13.3099 13.4056 13.3333 13.3335 13.3333H2.66683C2.48274 13.3333 2.3335 13.184 2.3335 12.9999C2.3335 12.9278 2.35689 12.8576 2.40016 12.7999L2.66683 12.4444V6.66658C2.66683 3.72107 5.05464 1.33325 8.00016 1.33325C10.9457 1.33325 13.3335 3.72107 13.3335 6.66658V12.4444ZM6.3335 13.9999H9.66683C9.66683 14.9204 8.92063 15.6666 8.00016 15.6666C7.0797 15.6666 6.3335 14.9204 6.3335 13.9999Z" fill="currentColor"/>
    </svg>
  )
}
