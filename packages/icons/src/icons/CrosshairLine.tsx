import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CrosshairLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66683 13.292C11.0793 12.9912 12.9914 11.0791 13.2922 8.66658H11.3335V7.33325H13.2922C12.9914 4.92077 11.0793 3.00868 8.66683 2.70785V4.66658H7.3335V2.70785C4.92102 3.00868 3.00892 4.92077 2.70809 7.33325H4.66683V8.66658H2.70809C3.00892 11.0791 4.92102 12.9912 7.3335 13.292V11.3333H8.66683V13.292ZM8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666ZM8.00016 9.33325C7.26376 9.33325 6.66683 8.73632 6.66683 7.99992C6.66683 7.26352 7.26376 6.66658 8.00016 6.66658C8.73656 6.66658 9.3335 7.26352 9.3335 7.99992C9.3335 8.73632 8.73656 9.33325 8.00016 9.33325Z" fill="currentColor"/>
    </svg>
  )
}
