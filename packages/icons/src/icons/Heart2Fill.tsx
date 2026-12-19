import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Heart2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.4952 3.17158C15.0037 4.68315 15.0555 7.09134 13.6526 8.662L8.00009 14.3233L2.34775 8.662C0.944862 7.09134 0.997302 4.67934 2.50507 3.17158C3.67713 1.99951 5.3956 1.70686 6.8405 2.29363L4.22893 4.90562L5.17174 5.84843L8.00016 3.02L7.99163 3.01078C7.99469 3.01352 7.99776 3.01627 8.00083 3.01902C9.56683 1.61334 11.9868 1.66 13.4952 3.17158Z" fill="currentColor"/>
    </svg>
  )
}
