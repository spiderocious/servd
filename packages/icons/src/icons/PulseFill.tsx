import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PulseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.99984 5.02578L9.99984 14.3591L12.4394 8.6667H15.3332V7.33337H11.5602L9.99984 10.9743L5.99984 1.64099L3.56024 7.33337H0.666504V8.6667H4.43944L5.99984 5.02578Z" fill="currentColor"/>
    </svg>
  )
}
