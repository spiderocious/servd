import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MedalFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 4.66676C10.9454 4.66676 13.3332 7.05455 13.3332 10.0001C13.3332 12.9456 10.9454 15.3334 7.99984 15.3334C5.05432 15.3334 2.6665 12.9456 2.6665 10.0001C2.6665 7.05455 5.05432 4.66676 7.99984 4.66676ZM7.99984 7.00008L7.11817 8.78655L5.14667 9.07302L6.57325 10.4636L6.23648 12.4271L7.99984 11.5001L9.76317 12.4271L9.42644 10.4636L10.853 9.07302L8.8815 8.78655L7.99984 7.00008ZM8.6665 1.33276L11.9998 1.33343V3.33343L11.0909 4.0918C10.3535 3.70524 9.53484 3.45266 8.66724 3.36642L8.6665 1.33276ZM7.33317 1.33276L7.33297 3.36637C6.46544 3.45252 5.64681 3.705 4.90944 4.09146L3.99984 3.33343V1.33343L7.33317 1.33276Z" fill="currentColor"/>
    </svg>
  )
}
