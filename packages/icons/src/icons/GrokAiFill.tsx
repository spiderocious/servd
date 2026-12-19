import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GrokAiFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#grokaifill__clip0_6117_25681)">
      <path d="M3.2928 3.30729C5.24363 1.35565 8.1169 0.8635 10.5168 1.85221C11.0477 2.04966 11.5106 2.33057 11.8716 2.5918L9.8677 3.51823C8.00184 2.73455 5.86433 3.26747 4.55973 4.57357C2.85054 6.2833 2.46262 9.20913 4.32015 11.1881L4.50504 11.3776L0.0825195 15.3333C1.33248 14.0181 2.59655 12.3819 1.83968 10.5397C0.826378 8.0748 1.41649 5.18604 3.2928 3.30729ZM15.9334 0.0664062C14.4236 2.18283 13.8102 3.65903 14.4686 6.49349L14.464 6.48893C14.9662 8.6228 14.429 10.9893 12.6952 12.7253C10.5092 14.9152 7.01137 15.4027 4.1307 13.4317L6.13916 12.5007C7.97764 13.2234 9.98917 12.9056 11.4347 11.4583C12.8802 10.011 13.2048 7.90313 12.4784 6.14909C12.3403 5.81653 11.9263 5.73267 11.6366 5.94661L5.7264 10.3145L14.1926 1.80078V1.80794L15.9334 0.0664062Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="grokaifill__clip0_6117_25681">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
