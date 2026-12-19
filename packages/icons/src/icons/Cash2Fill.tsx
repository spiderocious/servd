import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Cash2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M0.666667 2H0V12.0001H13.3333V2H0.666667ZM6.66667 5C5.5621 5 4.66667 5.89543 4.66667 7C4.66667 8.1046 5.5621 9 6.66667 9C7.77127 9 8.66667 8.1046 8.66667 7C8.66667 5.89543 7.77127 5 6.66667 5ZM16 14.0001V5.33333H14.6667V13.3334H3.33333V14.6667H16V14.0001Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/>
    </svg>
  )
}
