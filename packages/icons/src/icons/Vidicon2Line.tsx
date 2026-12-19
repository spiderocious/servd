import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Vidicon2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.6665 3.99992V2.66659H3.33317V1.33325H9.99984V3.99992H10.6665C11.0347 3.99992 11.3332 4.2984 11.3332 4.66659V6.13325L14.8087 3.70039C14.9595 3.59482 15.1674 3.6315 15.2729 3.78232C15.3121 3.83835 15.3332 3.90508 15.3332 3.97347V12.0264C15.3332 12.2105 15.1839 12.3597 14.9998 12.3597C14.9314 12.3597 14.8647 12.3387 14.8087 12.2995L11.3332 9.86659V12.6666C11.3332 13.0348 11.0347 13.3333 10.6665 13.3333H1.33317C0.964984 13.3333 0.666504 13.0348 0.666504 12.6666V4.66659C0.666504 4.2984 0.964984 3.99992 1.33317 3.99992H8.6665ZM9.99984 5.33325H1.99984V11.9999H9.99984V5.33325ZM11.3332 8.23905L13.9998 10.1057V5.89412L11.3332 7.76079V8.23905ZM3.33317 6.66659H4.6665V7.99992H3.33317V6.66659Z" fill="currentColor"/>
    </svg>
  )
}
