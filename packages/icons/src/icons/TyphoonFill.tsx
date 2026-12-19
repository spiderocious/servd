import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TyphoonFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.7698 1.1333L9.91456 2.82206C10.7648 3.08217 11.5637 3.52064 12.241 4.13747C14.5831 6.27067 14.5831 9.72929 12.241 11.8625C10.5132 13.4361 7.8431 14.4375 4.23056 14.8666L6.08575 13.1779C5.23552 12.9178 4.4366 12.4793 3.75936 11.8625C1.41723 9.72929 1.40336 6.2833 3.75936 4.13747C5.4871 2.56386 8.15723 1.56247 11.7698 1.1333ZM8.00016 5.3333C6.34331 5.3333 5.00016 6.52721 5.00016 7.99996C5.00016 9.47276 6.34331 10.6666 8.00016 10.6666C9.65703 10.6666 11.0002 9.47276 11.0002 7.99996C11.0002 6.52721 9.65703 5.3333 8.00016 5.3333Z" fill="currentColor"/>
    </svg>
  )
}
