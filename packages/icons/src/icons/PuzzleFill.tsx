import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PuzzleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33333 2.66675C5.33333 1.56218 6.22877 0.666748 7.33333 0.666748C8.43793 0.666748 9.33333 1.56218 9.33333 2.66675C9.33333 2.90051 9.2932 3.12489 9.21953 3.33341H12C12.3682 3.33341 12.6667 3.63189 12.6667 4.00008V6.78055C12.8752 6.70688 13.0996 6.66675 13.3333 6.66675C14.4379 6.66675 15.3333 7.56215 15.3333 8.66675C15.3333 9.77135 14.4379 10.6667 13.3333 10.6667C13.0996 10.6667 12.8752 10.6266 12.6667 10.5529V13.3334C12.6667 13.7016 12.3682 14.0001 12 14.0001H2.66667C2.29848 14.0001 2 13.7016 2 13.3334V4.00008C2 3.63189 2.29848 3.33341 2.66667 3.33341H5.44714C5.37343 3.12489 5.33333 2.90051 5.33333 2.66675Z" fill="currentColor"/>
    </svg>
  )
}
