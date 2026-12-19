import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MedicineBottleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6665 1.33337V2.66671H11.3332V4.66671C12.4378 4.66671 13.3332 5.56214 13.3332 6.66671V14C13.3332 14.3682 13.0347 14.6667 12.6665 14.6667H3.33317C2.96498 14.6667 2.6665 14.3682 2.6665 14V6.66671C2.6665 5.56214 3.56194 4.66671 4.6665 4.66671V2.66671H3.33317V1.33337H12.6665ZM11.3332 6.00004H4.6665C4.29832 6.00004 3.99984 6.29852 3.99984 6.66671V13.3334H11.9998V6.66671C11.9998 6.29852 11.7014 6.00004 11.3332 6.00004ZM8.6665 7.33337V8.66671H9.99984V10H8.66584L8.6665 11.3334H7.33317L7.3325 10H5.99984V8.66671H7.33317V7.33337H8.6665ZM9.99984 2.66671H5.99984V4.66671H9.99984V2.66671Z" fill="currentColor"/>
    </svg>
  )
}
