import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GeminiFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#geminifill__clip0_6117_25653)">
      <path d="M15.9997 8.01567C11.7083 8.27447 8.27427 11.7087 8.01547 16H7.98413C7.72533 11.7087 4.29127 8.27447 0 8.01567V7.98433C4.29127 7.72553 7.72533 4.29146 7.98413 0H8.01547C8.27427 4.29146 11.7083 7.72553 15.9997 7.98433V8.01567Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="geminifill__clip0_6117_25653">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
