import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GooglePlayLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66715 1.15625C2.78445 1.15625 2.89967 1.1872 3.00117 1.24596L13.6706 7.423C13.9892 7.60746 14.098 8.01533 13.9135 8.334C13.8552 8.4348 13.7714 8.51853 13.6706 8.57693L3.00117 14.7539C2.68253 14.9384 2.27468 14.8297 2.0902 14.511C2.03144 14.4095 2.00049 14.2943 2.00049 14.177V1.82292C2.00049 1.45472 2.29896 1.15625 2.66715 1.15625ZM8.19524 8.94213L5.19649 11.9416L8.99584 9.74226L8.19524 8.94213ZM3.33316 4.07958V11.9189L7.25257 7.99946L3.33316 4.07958ZM10.1892 6.9476L9.1379 7.99946L10.1898 9.05093L12.0058 7.99993L10.1892 6.9476ZM5.19582 4.05691L8.19524 7.0568L8.99517 6.25624L5.19582 4.05691Z" fill="currentColor"/>
    </svg>
  )
}
