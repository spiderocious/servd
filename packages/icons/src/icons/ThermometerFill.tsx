import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ThermometerFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.7045 2.29582C14.7459 3.33721 14.7459 5.02565 13.7045 6.06705L8.23769 11.5339C7.80949 11.962 7.24836 12.2318 6.64654 12.2986L4.39412 12.5481L2.86219 14.0809C2.60184 14.3413 2.17973 14.3413 1.91938 14.0809C1.65903 13.8206 1.65903 13.3984 1.91938 13.1381L3.45145 11.6054L3.7017 9.35377C3.76857 8.75197 4.03827 8.19084 4.46644 7.76264L9.93323 2.29582C10.9746 1.25442 12.6631 1.25442 13.7045 2.29582ZM7.57623 8.42411L6.63343 9.36691L8.04763 10.7811L8.99043 9.83831L7.57623 8.42411ZM9.46183 6.53846L8.51903 7.48124L9.93323 8.89551L10.8761 7.95264L9.46183 6.53846ZM11.3475 4.65284L10.4047 5.59565L11.8189 7.00984L12.7617 6.06705L11.3475 4.65284Z" fill="currentColor"/>
    </svg>
  )
}
