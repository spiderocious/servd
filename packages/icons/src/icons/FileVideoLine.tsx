import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileVideoLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 2.66671V5.33337H12.6667V13.3334H3.33333V2.66671H10ZM2.66567 1.33337C2.29833 1.33337 2 1.62941 2 1.99457V14.0055C2 14.3632 2.29651 14.6667 2.66227 14.6667H13.3377C13.7034 14.6667 14 14.366 14 13.995L13.9998 4.66671L10.6667 1.33337H2.66567ZM10.0005 7.77804L6.74793 5.60961C6.70413 5.5804 6.65267 5.56482 6.6 5.56482C6.45273 5.56482 6.33333 5.68421 6.33333 5.83149V10.1683C6.33333 10.221 6.34893 10.2724 6.37813 10.3162C6.4598 10.4388 6.6254 10.4719 6.74793 10.3902L10.0005 8.22177C10.0298 8.20224 10.0549 8.17711 10.0745 8.14784C10.1562 8.02531 10.1231 7.85971 10.0005 7.77804Z" fill="currentColor"/>
    </svg>
  )
}
