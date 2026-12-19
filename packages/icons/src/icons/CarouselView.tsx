import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CarouselView({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.6665 2H0.666504V3.33333H1.99984V12.6667H0.666504V14H2.6665C3.03469 14 3.33317 13.7015 3.33317 13.3333V2.66667C3.33317 2.29848 3.03469 2 2.6665 2ZM4.6665 2.66667C4.6665 2.29848 4.96498 2 5.33317 2H10.6665C11.0347 2 11.3332 2.29848 11.3332 2.66667V13.3333C11.3332 13.7015 11.0347 14 10.6665 14H5.33317C4.96498 14 4.6665 13.7015 4.6665 13.3333V2.66667ZM5.99984 3.33333V12.6667H9.99984V3.33333H5.99984ZM12.6665 2.66667C12.6665 2.29848 12.965 2 13.3332 2H15.3332V3.33333H13.9998V12.6667H15.3332V14H13.3332C12.965 14 12.6665 13.7015 12.6665 13.3333V2.66667Z" fill="currentColor"/>
    </svg>
  )
}
