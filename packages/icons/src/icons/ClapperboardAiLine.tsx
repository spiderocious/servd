import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ClapperboardAiLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#clapperboardailine__clip0_6117_26465)">
      <path d="M13.6447 5.79594L13.8091 5.41882C14.1021 4.7464 14.6298 4.21102 15.2884 3.91814L15.7948 3.6929C16.0686 3.5711 16.0686 3.17262 15.7948 3.05083L15.3167 2.83818C14.6412 2.53776 14.104 1.98257 13.816 1.2873L13.6472 0.879769C13.5296 0.595741 13.1374 0.595741 13.0197 0.879769L12.8509 1.2873C12.563 1.98257 12.0258 2.53776 11.3503 2.83818L10.8722 3.05083C10.5984 3.17262 10.5984 3.5711 10.8722 3.6929L11.3786 3.91814C12.0372 4.21102 12.5649 4.7464 12.8579 5.41882L13.0222 5.79594C13.1426 6.07203 13.5244 6.07203 13.6447 5.79594ZM9.5385 2.00008H9.5611C9.4137 2.41712 9.3335 2.8659 9.3335 3.33342C9.3335 3.80093 9.4137 4.24971 9.5611 4.66675H7.9989L9.5385 2.00008ZM13.3335 7.33342V12.6667H2.66683V4.30726L3.99888 2.00008H1.9947C1.63704 2.00008 1.3335 2.29659 1.3335 2.66235V13.3378C1.3335 13.7035 1.62953 14.0001 1.9947 14.0001H14.0056C14.3633 14.0001 14.6668 13.7035 14.6668 13.3378V7.33342H13.3335ZM5.53848 2.00008L3.99888 4.66675H6.45928L7.9989 2.00008H5.53848Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="clapperboardailine__clip0_6117_26465">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
