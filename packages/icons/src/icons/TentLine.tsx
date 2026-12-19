import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TentLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.7354 12.6667L8.5771 2.0002C8.51864 1.89885 8.43444 1.81469 8.3331 1.75618C8.01424 1.57208 7.6065 1.68133 7.42244 2.0002L1.26409 12.6667H0.666504V14.0001C5.55539 14.0001 10.4443 14.0001 15.3332 14.0001V12.6667H14.7354ZM5.06644 12.6669H2.80362L7.99977 3.66686L13.1959 12.6669H10.9332L7.99984 7.33342L5.06644 12.6669ZM7.99984 10.1001L9.4115 12.6667H6.5882L7.99984 10.1001Z" fill="currentColor"/>
    </svg>
  )
}
