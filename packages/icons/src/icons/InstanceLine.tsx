import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function InstanceLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.99984 5.10203V10.8979L7.99984 13.7926L12.9998 10.8979V5.10203L7.99984 2.20729L2.99984 5.10203ZM7.99984 0.666626L14.3332 4.33329V11.6666L7.99984 15.3333L1.6665 11.6666V4.33329L7.99984 0.666626ZM4.33248 6.64706L7.33317 8.38429V11.75H8.6665V8.38429L11.6672 6.64707L10.9992 5.49316L7.99984 7.22963L5.00053 5.49316L4.33248 6.64706Z" fill="currentColor"/>
    </svg>
  )
}
