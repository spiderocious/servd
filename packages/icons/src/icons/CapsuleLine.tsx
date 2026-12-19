import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CapsuleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.1856 2.81452C14.7476 4.37661 14.7476 6.90929 13.1856 8.47136L8.4715 13.1854C6.90937 14.7475 4.37674 14.7475 2.81464 13.1854C1.25254 11.6233 1.25254 9.09069 2.81464 7.52856L7.5287 2.81452C9.09077 1.25242 11.6234 1.25242 13.1856 2.81452ZM9.41477 10.3565L5.64354 6.58528L3.75745 8.47136C2.71605 9.51276 2.71605 11.2012 3.75745 12.2426C4.79884 13.284 6.48728 13.284 7.5287 12.2426L9.41477 10.3565ZM12.2427 3.75733C11.2013 2.71593 9.5129 2.71593 8.4715 3.75733L6.58634 5.64247L10.3576 9.41369L12.2427 7.52856C13.2841 6.48717 13.2841 4.79873 12.2427 3.75733Z" fill="currentColor"/>
    </svg>
  )
}
