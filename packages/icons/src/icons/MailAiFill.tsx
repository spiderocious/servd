import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailAiFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#mailaifill__clip0_6117_22451)">
      <path d="M13.8091 5.41882L13.6447 5.79594C13.5244 6.07203 13.1426 6.07203 13.0222 5.79594L12.8579 5.41882C12.5649 4.7464 12.0372 4.21102 11.3786 3.91814L10.8722 3.6929C10.5984 3.5711 10.5984 3.17262 10.8722 3.05083L11.3503 2.83818C12.0258 2.53776 12.563 1.98257 12.8509 1.2873L13.0197 0.879769C13.1374 0.595741 13.5296 0.595741 13.6472 0.879769L13.816 1.2873C14.104 1.98257 14.6412 2.53776 15.3167 2.83818L15.7948 3.05083C16.0686 3.17262 16.0686 3.5711 15.7948 3.6929L15.2884 3.91814C14.6298 4.21102 14.1021 4.7464 13.8091 5.41882ZM13.3334 7.33342C13.801 7.33342 14.2498 7.25321 14.6668 7.10581V13.3334C14.6668 13.7016 14.3684 14.0001 14.0002 14.0001H1.3335V2.66675C1.3335 2.29856 1.63198 2.00008 2.00016 2.00008H9.56103C9.41363 2.41712 9.33343 2.8659 9.33343 3.33342C9.33343 4.29586 9.67336 5.17891 10.2397 5.86907L8.0001 7.78868L3.7673 4.16057L2.89958 5.17292L8.0001 9.54481L11.2572 6.75302C11.8624 7.12128 12.5732 7.33342 13.3334 7.33342Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="mailaifill__clip0_6117_22451">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
