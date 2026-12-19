import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VolumeDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.6665 4.81371L6.40172 6.66673H3.99984V9.3334H6.40172L8.6665 11.1864V4.81371ZM5.92576 10.6667H3.33317C2.96498 10.6667 2.6665 10.3683 2.6665 10.0001V6.00005C2.6665 5.63185 2.96498 5.33338 3.33317 5.33338H5.92576L9.45544 2.44547C9.5979 2.3289 9.8079 2.3499 9.9245 2.49238C9.97324 2.55193 9.99984 2.62651 9.99984 2.70346V13.2966C9.99984 13.4807 9.85057 13.6299 9.6665 13.6299C9.58957 13.6299 9.51497 13.6033 9.45544 13.5546L5.92576 10.6667ZM12.5752 11.0607L11.6272 10.1127C12.2593 9.62507 12.6665 8.86013 12.6665 8.00007C12.6665 7.04647 12.166 6.20984 11.4134 5.73844L12.3724 4.77937C13.3596 5.50777 13.9998 6.67913 13.9998 8.00007C13.9998 9.22813 13.4464 10.327 12.5752 11.0607Z" fill="currentColor"/>
    </svg>
  )
}
