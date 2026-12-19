import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SettingsLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 0.666748L14.3332 4.33341V11.6667L7.99984 15.3334L1.6665 11.6667V4.33341L7.99984 0.666748ZM7.99984 2.20741L2.99984 5.10215V10.898L7.99984 13.7927L12.9998 10.898V5.10215L7.99984 2.20741ZM7.99984 10.6667C6.52708 10.6667 5.33317 9.47281 5.33317 8.00008C5.33317 6.52732 6.52708 5.33342 7.99984 5.33342C9.47257 5.33342 10.6665 6.52732 10.6665 8.00008C10.6665 9.47281 9.47257 10.6667 7.99984 10.6667ZM7.99984 9.33342C8.73624 9.33342 9.33317 8.73648 9.33317 8.00008C9.33317 7.26368 8.73624 6.66675 7.99984 6.66675C7.26344 6.66675 6.6665 7.26368 6.6665 8.00008C6.6665 8.73648 7.26344 9.33342 7.99984 9.33342Z" fill="currentColor"/>
    </svg>
  )
}
