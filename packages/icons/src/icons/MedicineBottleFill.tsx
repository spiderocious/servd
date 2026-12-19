import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MedicineBottleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3332 3.33337V4.66671C12.4378 4.66671 13.3332 5.56214 13.3332 6.66671V14C13.3332 14.3682 13.0347 14.6667 12.6665 14.6667H3.33317C2.96498 14.6667 2.6665 14.3682 2.6665 14V6.66671C2.6665 5.56214 3.56194 4.66671 4.6665 4.66671V3.33337H11.3332ZM8.6665 7.33337H7.33317V8.66671H5.99984V10H7.3325L7.33317 11.3334H8.6665L8.66584 10H9.99984V8.66671H8.6665V7.33337ZM12.6665 1.33337V2.66671H3.33317V1.33337H12.6665Z" fill="currentColor"/>
    </svg>
  )
}
