import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Bank2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#bank2fill__clip0_6117_22658)">
      <path d="M15.3335 4.29443V6.70654H13.4976V13.3726H15.3335V15.3726H0.666504V13.3726H2.50244V6.70654H0.666504V4.29443L1.03467 4.10986L7.70166 0.776855L7.99951 0.627441L15.3335 4.29443ZM9.00049 13.3726H11.4976V6.70654H9.00049V13.3726ZM4.50244 13.3726H7.00049V6.70654H4.50244V13.3726Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="bank2fill__clip0_6117_22658">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
