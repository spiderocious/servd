import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function InstanceFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 0.666626L14.3332 4.33329V11.6666L7.99984 15.3333L1.6665 11.6666V4.33329L7.99984 0.666626ZM4.33248 6.64722L7.33317 8.38449V11.7501H8.6665V8.38449L11.6672 6.64723L10.9992 5.49333L7.99984 7.22976L5.00053 5.49332L4.33248 6.64722Z" fill="currentColor"/>
    </svg>
  )
}
