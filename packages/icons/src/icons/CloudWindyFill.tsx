import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CloudWindyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33317 12.6667V10.0046H1.38266C0.927231 9.21907 0.666504 8.30667 0.666504 7.33333C0.666504 4.38781 3.05432 2 5.99984 2C8.2631 2 10.1971 3.40977 10.9716 5.39909C11.1966 5.35593 11.4289 5.33333 11.6665 5.33333C13.6916 5.33333 15.3332 6.97493 15.3332 9C15.3332 11.0251 13.6916 12.6667 11.6665 12.6667H9.33317ZM3.99984 14H10.6665V15.3333H3.99984V14ZM1.33317 11.3333H7.99984V12.6667H1.33317V11.3333Z" fill="currentColor"/>
    </svg>
  )
}
