import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CodeAiLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.8089 6.75207L11.6445 7.1292C11.5243 7.40527 11.1424 7.40527 11.0221 7.1292L10.8577 6.75207C10.5647 6.07965 10.037 5.54427 9.37847 5.25139L8.872 5.02615C8.5982 4.90435 8.5982 4.50587 8.872 4.38408L9.35013 4.17143C10.0256 3.87101 10.5628 3.31582 10.8507 2.62055L11.0195 2.21302C11.1372 1.92899 11.5295 1.92899 11.6471 2.21302L11.8159 2.62055C12.1039 3.31582 12.6411 3.87101 13.3165 4.17143L13.7946 4.38408C14.0685 4.50587 14.0685 4.90435 13.7946 5.02615L13.2882 5.25139C12.6297 5.54427 12.1019 6.07965 11.8089 6.75207ZM1.88562 8.00007L4.71405 10.8285L3.77123 11.7713L0 8.00007L3.77123 4.22884L4.71405 5.17165L1.88562 8.00007ZM12.2286 11.7715L15.9999 8.0002L14.1143 6.11459L13.1714 7.0574L14.1143 8.0002L11.2858 10.8286L12.2286 11.7715Z" fill="currentColor"/>
    </svg>
  )
}
