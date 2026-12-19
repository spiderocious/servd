import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Exchange2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.6665 14.3333C3.00965 14.3333 1.6665 12.9902 1.6665 11.3333C1.6665 9.67647 3.00965 8.33334 4.6665 8.33334C6.32336 8.33334 7.6665 9.67647 7.6665 11.3333C7.6665 12.9902 6.32336 14.3333 4.6665 14.3333ZM11.3332 7.66667C9.6763 7.66667 8.33317 6.32353 8.33317 4.66667C8.33317 3.00982 9.6763 1.66667 11.3332 1.66667C12.99 1.66667 14.3332 3.00982 14.3332 4.66667C14.3332 6.32353 12.99 7.66667 11.3332 7.66667ZM1.99984 5.33334C1.99984 3.49239 3.49222 2.00001 5.33317 2.00001H7.33317V3.33334H5.33317C4.2286 3.33334 3.33317 4.22877 3.33317 5.33334V7.33334H1.99984V5.33334ZM12.6665 8.66667V10.6667C12.6665 11.7713 11.7711 12.6667 10.6665 12.6667H8.6665V14H10.6665C12.5074 14 13.9998 12.5076 13.9998 10.6667V8.66667H12.6665Z" fill="currentColor"/>
    </svg>
  )
}
