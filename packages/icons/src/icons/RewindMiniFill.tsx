import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RewindMiniFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33363 11.3567C7.33363 11.4256 7.3123 11.4927 7.27263 11.549C7.16643 11.6994 6.9585 11.7353 6.8081 11.6291L2.05276 8.27241C2.02168 8.25048 1.99459 8.22341 1.97266 8.19228C1.8665 8.04188 1.90236 7.83395 2.05276 7.72775L6.8081 4.37107C6.8643 4.33137 6.93143 4.31006 7.0003 4.31006C7.18436 4.31006 7.33363 4.45929 7.33363 4.64339V11.3567ZM8.05276 8.27241C8.0217 8.25048 7.99456 8.22341 7.97263 8.19228C7.8665 8.04188 7.90236 7.83395 8.05276 7.72775L12.8081 4.37107C12.8643 4.33137 12.9314 4.31006 13.0003 4.31006C13.1844 4.31006 13.3336 4.45929 13.3336 4.64339V11.3567C13.3336 11.4256 13.3123 11.4927 13.2726 11.549C13.1664 11.6994 12.9585 11.7353 12.8081 11.6291L8.05276 8.27241Z" fill="currentColor"/>
    </svg>
  )
}
