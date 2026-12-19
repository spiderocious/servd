import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GoogleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 7.33333H13.6886C13.7179 7.5898 13.7333 7.8528 13.7333 8.12247C13.7333 9.9456 13.0803 11.4803 11.9483 12.5225C10.9578 13.4367 9.60267 13.9728 7.9864 13.9728C5.64622 13.9728 3.62177 12.6313 2.63673 10.6749C2.2313 9.86667 2 8.9524 2 7.9864C2 7.0204 2.2313 6.10613 2.63673 5.29799C3.62177 3.34151 5.64622 2 7.9864 2C9.6 2 10.9551 2.59322 11.9918 3.55919L11.017 4.53401C10.2455 3.78769 9.20187 3.33333 8 3.33333C5.42267 3.33333 3.33333 5.42267 3.33333 8C3.33333 10.5773 5.42267 12.6667 8 12.6667C10.351 12.6667 12.0962 10.9282 12.3847 8.66667H8V7.33333Z" fill="currentColor"/>
    </svg>
  )
}
