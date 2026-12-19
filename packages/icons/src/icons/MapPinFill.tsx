import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MapPinFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.2427 11.5759L8 15.8185L3.75736 11.5759C1.41421 9.23272 1.41421 5.43376 3.75736 3.09061C6.10051 0.747465 9.89947 0.747465 12.2427 3.09061C14.5858 5.43376 14.5858 9.23272 12.2427 11.5759ZM8 9.99992C9.47273 9.99992 10.6667 8.80599 10.6667 7.33325C10.6667 5.86049 9.47273 4.66659 8 4.66659C6.52724 4.66659 5.33333 5.86049 5.33333 7.33325C5.33333 8.80599 6.52724 9.99992 8 9.99992ZM8 8.66659C7.2636 8.66659 6.66667 8.06965 6.66667 7.33325C6.66667 6.59687 7.2636 5.99992 8 5.99992C8.7364 5.99992 9.33333 6.59687 9.33333 7.33325C9.33333 8.06965 8.7364 8.66659 8 8.66659Z" fill="currentColor"/>
    </svg>
  )
}
