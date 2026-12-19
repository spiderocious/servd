import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ReplyLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33317 13.3334L0.666504 8.00008L7.33317 2.66675V6.00008C11.015 6.00008 13.9998 8.98488 13.9998 12.6667C13.9998 12.8485 13.9926 13.0286 13.9783 13.2067C13.0035 11.3577 11.0919 10.0794 8.87517 10.0036L8.6665 10.0001H7.3331L7.33317 13.3334ZM5.99974 8.66675H7.3331L8.68924 8.66695L8.92077 8.67108C9.77697 8.70035 10.6034 8.87775 11.371 9.18235C10.393 8.05001 8.94677 7.33342 7.33317 7.33342H5.99984V5.44091L2.80088 8.00008L5.99978 10.5592L5.99974 8.66675Z" fill="currentColor"/>
    </svg>
  )
}
