import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SingleQuotesL({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.3891 11.5474C5.70227 10.8183 5.3335 10 5.3335 8.67353C5.3335 6.34057 6.97116 4.24911 9.3539 3.21545L9.94903 4.13386C7.7255 5.33693 7.29096 6.89733 7.11723 7.88133C7.47523 7.6962 7.9439 7.63107 8.4033 7.67367C9.60623 7.7852 10.5543 8.77267 10.5543 10C10.5543 11.2887 9.50963 12.3333 8.22096 12.3333C7.50556 12.3333 6.8215 12.0063 6.3891 11.5474Z" fill="currentColor"/>
    </svg>
  )
}
