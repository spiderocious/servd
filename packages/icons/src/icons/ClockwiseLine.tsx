import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ClockwiseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 7.0572L14.5524 5.83824L15.4952 6.78107L12.6668 9.60947L9.83843 6.78107L10.7812 5.83824L12.0002 7.0572V5.33333C12.0002 4.22877 11.1048 3.33333 10.0002 3.33333H7.3335V2H10.0002C11.8411 2 13.3335 3.49239 13.3335 5.33333V7.0572ZM8.66683 6C9.03503 6 9.3335 6.29848 9.3335 6.66667V13.3333C9.3335 13.7015 9.03503 14 8.66683 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V6.66667C1.3335 6.29848 1.63198 6 2.00016 6H8.66683ZM8.00016 7.33333H2.66683V12.6667H8.00016V7.33333Z" fill="currentColor"/>
    </svg>
  )
}
