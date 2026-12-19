import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CastFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H10.0002C10.0002 13.5466 9.96536 13.1013 9.89823 12.6667H13.3335V3.33333H2.66683V5.43527C2.2322 5.36815 1.78692 5.33333 1.3335 5.33333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM8.66683 14H7.3335C7.3335 10.6863 4.6472 8 1.3335 8V6.66667C5.38358 6.66667 8.66683 9.94993 8.66683 14ZM6.00016 14H4.66683C4.66683 12.1591 3.17444 10.6667 1.3335 10.6667V9.33333C3.91082 9.33333 6.00016 11.4227 6.00016 14ZM3.3335 14H1.3335V12C2.43806 12 3.3335 12.8954 3.3335 14ZM9.58216 11.3333C8.72883 8.69173 6.64176 6.60469 4.00016 5.75133V4.66667H12.0002V11.3333H9.58216Z" fill="currentColor"/>
    </svg>
  )
}
