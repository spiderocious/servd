import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SignalWifiErrorLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00033 2C10.8566 2 13.4797 2.99789 15.5403 4.66405L14.7026 5.70149C12.8711 4.22039 10.5393 3.33333 8.00033 3.33333C5.94105 3.33333 4.01804 3.9169 2.38768 4.92768L8.00033 11.8779L11.9999 6.92533V9.04733L8.00033 14L0.459961 4.66447C2.52052 2.99806 5.14389 2 8.00033 2ZM14.667 12.6667V14H13.3337V12.6667H14.667ZM14.667 6.66667V11.3333H13.3337V6.66667H14.667Z" fill="currentColor"/>
    </svg>
  )
}
