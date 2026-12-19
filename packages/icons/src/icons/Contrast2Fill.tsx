import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Contrast2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6644C4.31826 14.6644 1.3335 11.6797 1.3335 7.99772C1.3335 4.31583 4.31826 1.33105 8.00016 1.33105C11.682 1.33105 14.6668 4.31583 14.6668 7.99772C14.6668 11.6797 11.682 14.6644 8.00016 14.6644ZM3.55276 10.9479C4.50935 12.3783 6.13928 13.3201 7.98923 13.3201C10.9347 13.3201 13.3226 10.9323 13.3226 7.98679C13.3226 6.13679 12.3806 4.50681 10.9502 3.55023C11.5138 5.56875 11.0018 7.82452 9.41436 9.41199C7.8269 10.9995 5.57123 11.5114 3.55276 10.9479Z" fill="currentColor"/>
    </svg>
  )
}
