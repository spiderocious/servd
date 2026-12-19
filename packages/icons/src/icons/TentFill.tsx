import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TentFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.5771 2.0002L14.7354 12.6667H15.3332V14.0001H0.666504V12.6667H1.26409L7.42244 2.0002C7.6065 1.68133 8.01424 1.57208 8.3331 1.75618C8.43444 1.81469 8.51864 1.89885 8.5771 2.0002ZM7.99984 8.61661L5.7723 12.6667H10.2274L7.99984 8.61661Z" fill="currentColor"/>
    </svg>
  )
}
