import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Megaphone2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.20656 13.3967C8.2775 14.1065 7.77603 14.7463 7.06983 14.8472C6.44644 14.9361 5.84622 14.5757 5.63102 13.9839L4.66683 11.3336H8.00016L8.20656 13.3967ZM12.9637 1.35772C13.4068 1.06236 14.0002 1.37994 14.0002 1.9124V12.0875C14.0002 12.6199 13.4068 12.9375 12.9637 12.6421L10.0002 10.6669H5.00016C2.97522 10.6669 1.33366 9.02513 1.3335 7.00027C1.3335 4.97523 2.97512 3.33362 5.00016 3.33362H10.0002L12.9637 1.35772Z" fill="currentColor"/>
    </svg>
  )
}
