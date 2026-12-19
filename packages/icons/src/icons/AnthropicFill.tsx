import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AnthropicFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.1763 3.33337H8.9712L12.9199 13.3334H15.0738L11.1763 3.33337ZM4.81736 3.33337L0.919922 13.3334H3.12506L3.99685 11.2308H8.0994L8.91994 13.2821H11.1251L7.12507 3.33337H4.86864H4.81736ZM4.61223 9.38464L5.94556 5.84619L7.3302 9.38464H4.66352H4.61223Z" fill="currentColor"/>
    </svg>
  )
}
