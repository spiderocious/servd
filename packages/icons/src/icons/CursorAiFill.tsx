import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CursorAiFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0808 4.22002L8.29984 0.902074C8.11424 0.7955 7.88517 0.7955 7.6995 0.902074L1.91886 4.22002C1.76281 4.30957 1.6665 4.47525 1.6665 4.65465V11.3453C1.6665 11.5247 1.76281 11.6904 1.91886 11.7799L7.69984 15.0979C7.88544 15.2045 8.1145 15.2045 8.3001 15.0979L14.081 11.7799C14.2371 11.6904 14.3334 11.5247 14.3334 11.3453V4.65465C14.3334 4.47525 14.2368 4.30957 14.0808 4.22002ZM13.7176 4.92285L8.13704 14.5319C8.0993 14.5967 7.99964 14.5701 7.99964 14.4952V8.20327C7.99964 8.0776 7.9321 7.96127 7.82244 7.89813L2.34142 4.75231C2.27632 4.71482 2.30292 4.61581 2.37833 4.61581H13.5396C13.6981 4.61581 13.7969 4.78635 13.7176 4.92285Z" fill="currentColor"/>
    </svg>
  )
}
