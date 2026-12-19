import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TailwindCssFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99973 3.23999C5.88419 3.23999 4.56196 4.29776 4.03307 6.41332C4.82641 5.35554 5.75196 4.95888 6.80973 5.22332C7.41333 5.37406 7.8444 5.81171 8.32233 6.29696C9.10047 7.08633 10.0003 8 11.9664 8C14.0819 8 15.4042 6.9422 15.9331 4.82665C15.1397 5.88443 14.2142 6.2811 13.1564 6.01666C12.5528 5.86592 12.1218 5.42826 11.6438 4.94301C10.8663 4.15364 9.96653 3.23999 7.99973 3.23999ZM4.03307 8C1.91752 8 0.595295 9.0578 0.0664062 11.1733C0.85974 10.1155 1.78529 9.71886 2.84307 9.98333C3.44667 10.1341 3.87771 10.5717 4.35569 11.057C5.13382 11.8463 6.03359 12.76 7.99973 12.76C10.1153 12.76 11.4375 11.7022 11.9664 9.58666C11.1731 10.6445 10.2475 11.0411 9.18973 10.7767C8.58613 10.6259 8.15507 10.1883 7.67713 9.703C6.89967 8.91366 5.99988 8 4.03307 8Z" fill="currentColor"/>
    </svg>
  )
}
