import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoonFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.5873 1.3457C6.61065 2.25825 6.00016 3.55773 6.00016 4.99979C6.00016 7.7612 8.23876 9.9998 11.0002 9.9998C12.4422 9.9998 13.7417 9.38933 14.6542 8.41266C14.441 11.9023 11.5434 14.6665 8.00016 14.6665C4.31826 14.6665 1.3335 11.6817 1.3335 7.9998C1.3335 4.45656 4.09769 1.55892 7.5873 1.3457Z" fill="currentColor"/>
    </svg>
  )
}
