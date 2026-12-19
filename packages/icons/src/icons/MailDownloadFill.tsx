import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailDownloadFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 8.53513C14.0785 8.1948 13.3954 8 12.6668 8C10.4577 8 8.66683 9.79087 8.66683 12C8.66683 12.7286 8.86163 13.4117 9.20196 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V8.53513ZM8.04056 7.7886L3.76498 4.15847L2.90202 5.17487L8.0489 9.54473L13.1031 5.17077L12.2306 4.16256L8.04056 7.7886ZM13.3335 12H15.3335L12.6668 14.6667L10.0002 12H12.0002V9.33333H13.3335V12Z" fill="currentColor"/>
    </svg>
  )
}
