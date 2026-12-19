import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PackageBoxFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#packageboxfill__clip0_6117_24437)">
      <path d="M8.5983 8.59596V15.9296L14.9878 12.4154L15.3332 12.2254V11.8312V4.89179L12.5985 6.39587V9.33096L11.4012 9.99763V7.05436L8.5983 8.59596ZM7.40104 15.9293L1.01189 12.4153L0.666504 12.2253V11.8311V4.89175L7.40104 8.59576V15.9293ZM10.6595 5.94062L7.9999 7.40343L1.33344 3.73687L4.00896 2.26533L10.6595 5.94062ZM11.9001 5.25828L14.6664 3.73685L8.32117 0.247016L7.9999 0.0703125L7.67864 0.247016L5.24958 1.58299L11.9001 5.25828Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="packageboxfill__clip0_6117_24437">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
