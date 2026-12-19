import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GlobeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66686 14.0001H12.0002V15.3334H4.00021V14.0001H7.33353V13.3005C5.13792 13.0825 3.25567 11.7992 2.21094 9.97488L3.36879 9.31322C4.28805 10.9185 6.01782 12.0001 8.0002 12.0001C10.9457 12.0001 13.3335 9.61222 13.3335 6.66672C13.3335 4.68433 12.252 2.95455 10.6467 2.03529L11.3084 0.877441C13.3149 2.02651 14.6669 4.18873 14.6669 6.66672C14.6669 10.1236 12.0357 12.966 8.66686 13.3005V14.0001ZM8.0002 11.3334C5.42288 11.3334 3.33354 9.24402 3.33354 6.66672C3.33354 4.08939 5.42288 2.00005 8.0002 2.00005C10.5775 2.00005 12.6669 4.08939 12.6669 6.66672C12.6669 9.24402 10.5775 11.3334 8.0002 11.3334Z" fill="currentColor"/>
    </svg>
  )
}
