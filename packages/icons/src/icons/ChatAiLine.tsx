import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatAiLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#chatailine__clip0_6117_22698)">
      <path d="M13.8091 5.41882L13.6447 5.79594C13.5244 6.07203 13.1426 6.07203 13.0222 5.79594L12.8579 5.41882C12.5649 4.7464 12.0372 4.21102 11.3786 3.91814L10.8722 3.6929C10.5984 3.5711 10.5984 3.17262 10.8722 3.05083L11.3503 2.83818C12.0258 2.53776 12.563 1.98257 12.8509 1.2873L13.0197 0.879769C13.1374 0.595741 13.5296 0.595741 13.6472 0.879769L13.816 1.2873C14.104 1.98257 14.6412 2.53776 15.3167 2.83818L15.7948 3.05083C16.0686 3.17262 16.0686 3.5711 15.7948 3.6929L15.2884 3.91814C14.6298 4.21102 14.1021 4.7464 13.8091 5.41882ZM6.66683 2.00008H9.3335V3.33342H6.66683C4.45769 3.33342 2.66683 5.12428 2.66683 7.33342C2.66683 9.74008 4.30822 11.3105 8.00016 12.9866V11.3334H9.3335C11.5426 11.3334 13.3335 9.54255 13.3335 7.33342H14.6668C14.6668 10.2789 12.279 12.6667 9.3335 12.6667V15.0001C6.00016 13.6667 1.3335 11.6667 1.3335 7.33342C1.3335 4.3879 3.72131 2.00008 6.66683 2.00008Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="chatailine__clip0_6117_22698">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
