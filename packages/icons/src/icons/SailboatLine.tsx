import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SailboatLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.99986 12.0001H13.9998C14.184 12.0001 14.3332 12.1493 14.3332 12.3334C14.3332 12.4055 14.3098 12.4757 14.2665 12.5334L12.8665 14.4001C12.7406 14.5679 12.543 14.6667 12.3332 14.6667H3.66652C3.45668 14.6667 3.25909 14.5679 3.13319 14.4001L1.73319 12.5334C1.62273 12.3861 1.65258 12.1772 1.79986 12.0667C1.85756 12.0235 1.92773 12.0001 1.99986 12.0001ZM4.77402 9.33342H8.6665V4.46782L4.77402 9.33342ZM9.99984 1.61704V10.0001C9.99984 10.3683 9.70137 10.6667 9.33317 10.6667H2.6934C2.5093 10.6667 2.36006 10.5175 2.36006 10.3334C2.36006 10.2577 2.38582 10.1844 2.43311 10.1252L9.40624 1.40881C9.52124 1.26505 9.73097 1.24174 9.87477 1.35675C9.95384 1.42001 9.99984 1.51578 9.99984 1.61704Z" fill="currentColor"/>
    </svg>
  )
}
