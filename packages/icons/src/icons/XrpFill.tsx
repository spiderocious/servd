import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function XrpFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.519 2.66666H12.6276L9.63476 5.58064C9.19903 6.0033 8.61183 6.24024 8.00003 6.24024C7.38829 6.24024 6.80109 6.0033 6.36538 5.58064L3.37489 2.66666H1.48193L5.41967 6.50265C6.84616 7.89106 9.15729 7.89106 10.5828 6.50265L14.519 2.66666ZM1.48193 13.3333H3.36746L6.37311 10.4101C6.80716 9.98946 7.39216 9.75366 8.00156 9.75366C8.61103 9.75366 9.19603 9.98946 9.63009 10.4101L12.6347 13.3333H14.519L10.5722 9.49252C9.15109 8.11086 6.84876 8.11086 5.42869 9.49252L1.48193 13.3333Z" fill="currentColor"/>
    </svg>
  )
}
