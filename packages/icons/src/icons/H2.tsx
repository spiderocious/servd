import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function H2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 2.66666V7.33332H7.3335V2.66666H8.66683V13.3333H7.3335V8.66666H2.66683V13.3333H1.3335V2.66666H2.66683ZM12.3335 5.33332C13.7142 5.33332 14.8335 6.45261 14.8335 7.83332C14.8335 8.40492 14.6417 8.93172 14.3189 9.35279L14.2203 9.47346L12.023 12H14.6668V13.3333H10.0002L9.9997 12.296L13.214 8.59872C13.3922 8.39386 13.5002 8.12619 13.5002 7.83332C13.5002 7.18899 12.9778 6.66666 12.3335 6.66666C11.7214 6.66666 11.2194 7.13806 11.1707 7.73766L11.1668 7.83332H9.8335C9.8335 6.45261 10.9528 5.33332 12.3335 5.33332Z" fill="currentColor"/>
    </svg>
  )
}
