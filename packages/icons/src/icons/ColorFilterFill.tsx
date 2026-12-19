import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ColorFilterFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.0476 5.35174C11.2311 4.93861 11.333 4.48125 11.333 4.00008C11.333 2.15913 9.84064 0.666748 7.9997 0.666748C6.15876 0.666748 4.66638 2.15913 4.66638 4.00008C4.66638 5.72182 5.97174 7.13868 7.64677 7.31495C8.45704 6.16027 9.71717 5.47198 11.0476 5.35174ZM8.7693 11.9642C9.3305 10.7518 9.3645 9.31615 8.76964 8.03701C9.75977 6.67461 11.6392 6.25264 13.1302 7.11348C14.7245 8.03402 15.2708 10.0725 14.3503 11.6667C13.4298 13.2611 11.3912 13.8073 9.7969 12.8869C9.3803 12.6463 9.0353 12.3295 8.7693 11.9642ZM4.18191 6.68468C4.95134 7.77688 6.17765 8.52408 7.5829 8.64848C8.26757 10.1872 7.69324 12.0259 6.20222 12.8868C4.60791 13.8073 2.56927 13.261 1.6488 11.6667C0.728324 10.0724 1.27458 8.03375 2.86888 7.11328C3.28551 6.87275 3.73248 6.73235 4.18191 6.68468Z" fill="currentColor"/>
    </svg>
  )
}
