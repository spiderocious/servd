import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TrelloFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.50049 2H12.5005C13.3285 2 14.0005 2.67158 14.0005 3.5V12.5C14.0005 13.328 13.3288 14 12.5005 14H3.50049C2.67249 14 2.00049 13.3283 2.00049 12.5V3.5C2.00049 2.672 2.67207 2 3.50049 2ZM8.7805 4.28036V8.11967C8.7805 8.51747 9.10283 8.84 9.5003 8.84H11.7206C12.1182 8.84 12.4405 8.51767 12.4405 8.11967V4.28036C12.4405 3.88256 12.1181 3.56 11.7206 3.56H9.5003C9.1027 3.56 8.7805 3.88232 8.7805 4.28036ZM3.56049 4.2803V11.1197C3.56049 11.5175 3.88287 11.84 4.28031 11.84H6.50067C6.89823 11.84 7.2205 11.518 7.2205 11.1197V4.2803C7.2205 3.8825 6.8981 3.56 6.50067 3.56H4.28031C3.88269 3.56 3.56049 3.88202 3.56049 4.2803Z" fill="currentColor"/>
    </svg>
  )
}
