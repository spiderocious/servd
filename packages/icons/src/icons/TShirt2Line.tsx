import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TShirt2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.9987 2C5.9987 3.10457 6.89413 4 7.99866 4C9.10326 4 9.99866 3.10457 9.99866 2H13.9987C14.3669 2 14.6653 2.29848 14.6653 2.66667V7.33333C14.6653 7.70153 14.3669 8 13.9987 8H12.6647L12.6653 13.3333C12.6653 13.7015 12.3669 14 11.9987 14H3.9987C3.6305 14 3.33203 13.7015 3.33203 13.3333L3.33136 7.99933L1.9987 8C1.6305 8 1.33203 7.70153 1.33203 7.33333V2.66667C1.33203 2.29848 1.6305 2 1.9987 2H5.9987ZM13.332 3.33267H11.054L11.0428 3.36012C10.541 4.48153 9.43773 5.27501 8.14326 5.33025L7.99866 5.33333C6.6422 5.33333 5.47496 4.52307 4.95457 3.36012L4.9427 3.33267H2.66536V6.666L4.66453 6.66533L4.6647 12.6667H11.332L11.3312 6.66667L13.332 6.666V3.33267Z" fill="currentColor"/>
    </svg>
  )
}
