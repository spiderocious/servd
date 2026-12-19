import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UnpinLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.9801 11.4478L13.0373 12.3906L10.6809 10.0342L10.6317 10.0834L10.1603 12.4404L9.21753 13.3832L6.38912 10.5548L3.08929 13.8546L2.14648 12.9118L5.44631 9.61202L2.61788 6.78356L3.5607 5.84075L5.91772 5.36935L5.96686 5.32021L3.60915 2.9625L4.55196 2.01969L13.9801 11.4478ZM6.90966 6.26302L6.57507 6.59762L4.69381 6.97389L9.02727 11.3073L9.40346 9.42602L9.73806 9.09142L6.90966 6.26302ZM12.5174 6.31216L11.6237 7.20582L12.5665 8.14862L13.4602 7.25495L13.9316 7.72636L14.8744 6.78356L9.21753 1.12671L8.27473 2.06952L8.74613 2.54092L7.85246 3.43459L8.79526 4.3774L9.68893 3.48374L12.5174 6.31216Z" fill="currentColor"/>
    </svg>
  )
}
