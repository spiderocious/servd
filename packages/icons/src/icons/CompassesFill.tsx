import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CompassesFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33336 2.7484V1.33105H8.6667V2.7484C9.81683 3.04443 10.6667 4.08849 10.6667 5.33105C10.6667 6.07618 10.3611 6.74992 9.86836 7.23379L13.9107 14.2353L12.756 14.902L8.71403 7.90105C8.48676 7.96405 8.24736 7.99772 8.00003 7.99772C7.75276 7.99772 7.51329 7.96405 7.28603 7.90105L3.24406 14.902L2.08936 14.2353L6.1317 7.23379C5.63898 6.74992 5.33337 6.07618 5.33337 5.33105C5.33337 4.08849 6.18322 3.04443 7.33336 2.7484ZM8.00003 5.99772C8.36823 5.99772 8.6667 5.69925 8.6667 5.33105C8.6667 4.96287 8.36823 4.66439 8.00003 4.66439C7.63183 4.66439 7.33336 4.96287 7.33336 5.33105C7.33336 5.69925 7.63183 5.99772 8.00003 5.99772Z" fill="currentColor"/>
    </svg>
  )
}
