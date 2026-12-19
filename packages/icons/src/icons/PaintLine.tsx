import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PaintLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.8185 12.4881L13.997 11.3096L15.1755 12.4881C15.8263 13.139 15.8263 14.1943 15.1755 14.8451C14.5246 15.496 13.4693 15.496 12.8185 14.8451C12.1676 14.1943 12.1676 13.139 12.8185 12.4881ZM5.91907 0.719727L13.4615 8.26219C13.7219 8.52252 13.7219 8.94465 13.4615 9.20499L7.80467 14.8619C7.54433 15.1222 7.1222 15.1222 6.86187 14.8619L1.20503 9.20499C0.944679 8.94465 0.944679 8.52252 1.20503 8.26219L6.39048 3.07675L4.97627 1.66254L5.91907 0.719727ZM7.33327 4.01956L2.61924 8.73359L7.33327 13.4477L12.0473 8.73359L7.33327 4.01956Z" fill="currentColor"/>
    </svg>
  )
}
