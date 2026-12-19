import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function OilLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.04675 4.66675L3.99984 7.73715V13.3334H11.9998V4.66675H6.04675ZM5.33317 3.33341H12.6665C13.0347 3.33341 13.3332 3.63189 13.3332 4.00008V14.0001C13.3332 14.3683 13.0347 14.6667 12.6665 14.6667H3.33317C2.96498 14.6667 2.6665 14.3683 2.6665 14.0001V7.33342L5.33317 3.33341ZM8.6665 0.666748H11.9998C12.368 0.666748 12.6665 0.965228 12.6665 1.33341V2.66675H7.99984V1.33341C7.99984 0.965228 8.2983 0.666748 8.6665 0.666748ZM5.33317 8.00008H6.6665V12.0001H5.33317V8.00008Z" fill="currentColor"/>
    </svg>
  )
}
