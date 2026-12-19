import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TestTubeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3332 1.33337V2.66671H10.6665V12C10.6665 13.4728 9.47257 14.6667 7.99984 14.6667C6.52708 14.6667 5.33317 13.4728 5.33317 12V2.66671H4.6665V1.33337H11.3332ZM9.33317 6.66671H6.6665V12C6.6665 12.7364 7.26344 13.3334 7.99984 13.3334C8.73624 13.3334 9.33317 12.7364 9.33317 12V6.66671ZM8.6665 10C9.0347 10 9.33317 10.2985 9.33317 10.6667C9.33317 11.0349 9.0347 11.3334 8.6665 11.3334C8.2983 11.3334 7.99984 11.0349 7.99984 10.6667C7.99984 10.2985 8.2983 10 8.6665 10ZM7.33317 8.00004C7.70137 8.00004 7.99984 8.29851 7.99984 8.66671C7.99984 9.03491 7.70137 9.33337 7.33317 9.33337C6.96497 9.33337 6.6665 9.03491 6.6665 8.66671C6.6665 8.29851 6.96497 8.00004 7.33317 8.00004ZM9.33317 2.66671H6.6665V5.33337H9.33317V2.66671Z" fill="currentColor"/>
    </svg>
  )
}
