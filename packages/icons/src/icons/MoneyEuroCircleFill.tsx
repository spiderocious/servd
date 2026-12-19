import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoneyEuroCircleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00181C1.33643 4.31994 4.3212 1.33517 8.00311 1.33517C11.685 1.33517 14.6698 4.31994 14.6698 8.00181C14.6698 11.6837 11.685 14.6685 8.00311 14.6685ZM6.70311 7.33514C6.85751 6.57443 7.53011 6.00184 8.33644 6.00184C8.74657 6.00184 9.12211 6.14998 9.41244 6.39568L10.5464 5.63968C9.99804 5.04269 9.21091 4.66851 8.33644 4.66851C6.79224 4.66851 5.52055 5.83519 5.35474 7.33514H4.66976V8.66848H5.35474C5.52055 10.1685 6.79224 11.3351 8.33644 11.3351C9.21091 11.3351 9.99804 10.961 10.5464 10.364L9.41237 9.60801C9.12204 9.85374 8.74657 10.0018 8.33644 10.0018C7.53011 10.0018 6.85751 9.42928 6.70311 8.66848H10.0031V7.33514H6.70311Z" fill="currentColor"/>
    </svg>
  )
}
