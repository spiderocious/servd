import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AnthropicLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.41444 3.33337H10.845L14.734 13.3334H13.3034L9.41444 3.33337ZM5.10641 3.33337H6.89391L10.74 13.3334H9.31151L8.28584 10.6667H3.71445L2.68881 13.3334H1.26025L5.10641 3.33337ZM7.77304 9.33337L6.00015 4.72389L4.22727 9.33337H7.77304Z" fill="currentColor"/>
    </svg>
  )
}
