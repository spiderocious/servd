import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RainbowFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 2.6665C12.0499 2.6665 15.3332 5.94975 15.3332 9.99984V13.3332H13.3332V9.99984C13.3332 7.1099 11.0346 4.75681 8.16597 4.66904L7.99984 4.6665C5.1099 4.6665 2.75681 6.96504 2.66904 9.8337L2.6665 9.99984V13.3332H0.666504V9.99984C0.666504 5.94975 3.94975 2.6665 7.99984 2.6665ZM7.99984 5.33317C10.5772 5.33317 12.6665 7.4225 12.6665 9.99984V13.3332H10.6665V9.99984C10.6665 8.5717 9.54384 7.40577 8.1329 7.33644L7.99984 7.33317C6.5717 7.33317 5.40578 8.45584 5.33644 9.86677L5.33317 9.99984V13.3332H3.33317V9.99984C3.33317 7.4225 5.42251 5.33317 7.99984 5.33317ZM7.99984 7.99984C9.10444 7.99984 9.99984 8.89524 9.99984 9.99984V13.3332H5.99984V9.99984C5.99984 8.89524 6.89524 7.99984 7.99984 7.99984Z" fill="currentColor"/>
    </svg>
  )
}
