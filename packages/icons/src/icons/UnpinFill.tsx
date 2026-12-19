import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UnpinFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.9806 11.4477L13.0377 12.3906L10.6814 10.0343L10.6322 10.0834L10.1608 12.4404L9.21804 13.3832L6.38961 10.5548L3.08979 13.8546L2.14697 12.9118L5.44681 9.61202L2.61838 6.78355L3.56119 5.84076L5.91821 5.36935L5.96735 5.32021L3.60964 2.9625L4.55245 2.01969L13.9806 11.4477ZM12.567 8.14861L13.4607 7.25495L13.9321 7.72635L14.8749 6.78355L9.21804 1.12671L8.27524 2.06952L8.74664 2.54092L7.85297 3.43459L12.567 8.14861Z" fill="currentColor"/>
    </svg>
  )
}
