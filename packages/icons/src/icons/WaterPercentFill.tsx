import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function WaterPercentFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 0.179199L3.75736 4.42184C1.41421 6.76497 1.41421 10.564 3.75736 12.9071C6.10051 15.2502 9.89947 15.2502 12.2427 12.9071C14.5858 10.564 14.5858 6.76497 12.2427 4.42184L8 0.179199ZM10.8285 6.78077L6.11441 11.4948L5.1716 10.552L9.88567 5.83796L10.8285 6.78077ZM5.4073 6.07366C5.79783 5.68313 6.43099 5.68313 6.82153 6.07366C7.21207 6.46418 7.21207 7.09737 6.82153 7.48784C6.43099 7.87837 5.79783 7.87837 5.4073 7.48784C5.01677 7.09737 5.01677 6.46418 5.4073 6.07366ZM10.5927 11.2591C10.2022 11.6496 9.56907 11.6496 9.17853 11.2591C8.788 10.8686 8.788 10.2354 9.17853 9.8449C9.56907 9.45437 10.2022 9.45437 10.5927 9.8449C10.9833 10.2354 10.9833 10.8686 10.5927 11.2591Z" fill="currentColor"/>
    </svg>
  )
}
