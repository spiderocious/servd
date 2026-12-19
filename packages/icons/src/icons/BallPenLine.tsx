import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BallPenLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.8995 7.79888L11.4281 7.32748L4.82843 13.9271H2V11.0987L9.54247 3.55622L13.3137 7.32748C13.5741 7.58781 13.5741 8.00994 13.3137 8.27028L8.59967 12.9843L7.65687 12.0415L11.8995 7.79888ZM10.4853 6.38465L9.54247 5.44184L3.33333 11.651V12.5938H4.27614L10.4853 6.38465ZM12.3709 1.6706L14.2565 3.55622C14.5169 3.81657 14.5169 4.23868 14.2565 4.49903L13.3137 5.44184L10.4853 2.61341L11.4281 1.6706C11.6885 1.41026 12.1105 1.41026 12.3709 1.6706Z" fill="currentColor"/>
    </svg>
  )
}
