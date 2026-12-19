import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Medal2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00007 5.66659L9.41074 9.05825L13.0723 9.35185L10.2826 11.7416L11.1349 15.3147L8.00007 13.3999L4.86518 15.3147L5.7175 11.7416L2.92773 9.35185L6.58935 9.05825L8.00007 5.66659ZM8.00007 9.13792L7.50767 10.3223L6.23003 10.4246L7.2034 11.2588L6.9054 12.5059L8.00007 11.8375L9.09407 12.5059L8.79667 11.2588L9.7694 10.4246L8.4924 10.3223L8.00007 9.13792ZM5.33337 1.33325V7.33325H4.00003V1.33325H5.33337ZM12.0001 1.33325V7.33325H10.6667V1.33325H12.0001ZM8.66673 1.33325V4.66659H7.3334V1.33325H8.66673Z" fill="currentColor"/>
    </svg>
  )
}
