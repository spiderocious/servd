import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SettingsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 0.666748L14.3332 4.33341V11.6667L7.99984 15.3334L1.6665 11.6667V4.33341L7.99984 0.666748ZM7.99984 10.0001C9.10444 10.0001 9.99984 9.10468 9.99984 8.00008C9.99984 6.89548 9.10444 6.00008 7.99984 6.00008C6.89524 6.00008 5.99984 6.89548 5.99984 8.00008C5.99984 9.10468 6.89524 10.0001 7.99984 10.0001Z" fill="currentColor"/>
    </svg>
  )
}
