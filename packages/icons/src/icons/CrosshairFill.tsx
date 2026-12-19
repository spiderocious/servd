import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CrosshairFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.2922 8.66658C12.9914 11.0791 11.0793 12.9912 8.66683 13.292V11.3333H7.3335V13.292C4.92102 12.9912 3.00892 11.0791 2.70809 8.66658H4.66683V7.33325H2.70809C3.00892 4.92077 4.92102 3.00868 7.3335 2.70785V4.66658H8.66683V2.70785C11.0793 3.00868 12.9914 4.92077 13.2922 7.33325H11.3335V8.66658H13.2922ZM1.3335 7.99992C1.3335 11.6818 4.31826 14.6666 8.00016 14.6666C11.682 14.6666 14.6668 11.6818 14.6668 7.99992C14.6668 4.31802 11.682 1.33325 8.00016 1.33325C4.31826 1.33325 1.3335 4.31802 1.3335 7.99992ZM8.00016 9.99992C9.10476 9.99992 10.0002 9.10452 10.0002 7.99992C10.0002 6.89532 9.10476 5.99992 8.00016 5.99992C6.89556 5.99992 6.00016 6.89532 6.00016 7.99992C6.00016 9.10452 6.89556 9.99992 8.00016 9.99992Z" fill="currentColor"/>
    </svg>
  )
}
