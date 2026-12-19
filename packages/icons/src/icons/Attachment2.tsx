import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Attachment2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.88596 5.17159L6.1147 8.94281C5.85434 9.20314 5.85434 9.62527 6.1147 9.88561C6.37504 10.146 6.79716 10.146 7.0575 9.88561L10.8288 6.1144C11.6098 5.33335 11.6098 4.06702 10.8288 3.28597C10.0477 2.50492 8.78136 2.50492 8.0003 3.28597L4.22908 7.05721C2.92733 8.35894 2.92733 10.4695 4.22908 11.7713C5.53082 13.073 7.64136 13.073 8.9431 11.7713L12.7144 8.00001L13.6572 8.94281L9.88596 12.7141C8.0635 14.5365 5.10872 14.5365 3.28627 12.7141C1.46382 10.8916 1.46382 7.93688 3.28627 6.1144L7.0575 2.34316C8.35923 1.04142 10.4698 1.04142 11.7716 2.34316C13.0733 3.64491 13.0733 5.75546 11.7716 7.05721L8.0003 10.8285C7.2193 11.6095 5.95294 11.6095 5.17189 10.8285C4.39084 10.0474 4.39084 8.78108 5.17189 8.00001L8.9431 4.22878L9.88596 5.17159Z" fill="currentColor"/>
    </svg>
  )
}
