import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AdminFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 9.33317V14.6665H2.6665C2.6665 11.721 5.05432 9.33317 7.99984 9.33317ZM7.99984 8.6665C5.78984 8.6665 3.99984 6.8765 3.99984 4.6665C3.99984 2.4565 5.78984 0.666504 7.99984 0.666504C10.2098 0.666504 11.9998 2.4565 11.9998 4.6665C11.9998 6.8765 10.2098 8.6665 7.99984 8.6665ZM13.9998 11.3332H14.6665V14.6665H9.33317V11.3332H9.99984V10.6665C9.99984 9.5619 10.8952 8.6665 11.9998 8.6665C13.1044 8.6665 13.9998 9.5619 13.9998 10.6665V11.3332ZM12.6665 11.3332V10.6665C12.6665 10.2983 12.368 9.99984 11.9998 9.99984C11.6316 9.99984 11.3332 10.2983 11.3332 10.6665V11.3332H12.6665Z" fill="currentColor"/>
    </svg>
  )
}
