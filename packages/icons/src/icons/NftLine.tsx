import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NftLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.99984 7.99999C6.73624 7.99999 7.33317 7.40306 7.33317 6.66666C7.33317 5.93028 6.73624 5.33332 5.99984 5.33332C5.26346 5.33332 4.6665 5.93028 4.6665 6.66666C4.6665 7.40306 5.26346 7.99999 5.99984 7.99999ZM14.3332 4.33332L7.99984 0.666656L1.6665 4.33332V11.6667L7.99984 15.3333L14.3332 11.6667V4.33332ZM7.99984 2.20732L12.9998 5.10206V9.68919L9.95844 7.86439L4.6443 11.85L2.99984 10.8979V5.10206L7.99984 2.20732ZM7.99984 13.7927L5.89842 12.5761L10.0412 9.46892L12.7062 11.0679L7.99984 13.7927Z" fill="currentColor"/>
    </svg>
  )
}
