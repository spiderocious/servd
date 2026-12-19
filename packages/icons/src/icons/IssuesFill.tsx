import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function IssuesFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33325C11.6802 1.33325 14.6668 4.31992 14.6668 7.99992C14.6668 11.6799 11.6802 14.6666 8.00016 14.6666C4.32016 14.6666 1.3335 11.6799 1.3335 7.99992C1.3335 4.31992 4.32016 1.33325 8.00016 1.33325ZM8.00016 6.66658C7.26683 6.66658 6.66683 7.26658 6.66683 7.99992C6.66683 8.73325 7.26683 9.33325 8.00016 9.33325C8.7335 9.33325 9.3335 8.73325 9.3335 7.99992C9.3335 7.26658 8.7335 6.66658 8.00016 6.66658Z" fill="currentColor"/>
    </svg>
  )
}
