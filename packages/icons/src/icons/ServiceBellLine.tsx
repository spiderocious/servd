import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ServiceBellLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.99984 2H5.99984V3.33333H7.33317V4.03292C3.96429 4.3674 1.33317 7.2098 1.33317 10.6667V11.3333H14.6665V10.6667C14.6665 7.2098 12.0354 4.3674 8.6665 4.03292V3.33333H9.99984V2ZM7.99984 5.33333C10.7196 5.33333 12.9638 7.36913 13.2919 10H2.70776C3.03583 7.36913 5.28009 5.33333 7.99984 5.33333ZM15.3332 13.3333V12H0.666504V13.3333H15.3332Z" fill="currentColor"/>
    </svg>
  )
}
