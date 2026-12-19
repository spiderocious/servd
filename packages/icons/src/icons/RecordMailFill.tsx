import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RecordMailFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.49523 10H9.5048C8.9812 9.36607 8.66667 8.55307 8.66667 7.66667C8.66667 5.64162 10.3083 4 12.3333 4C14.3584 4 16 5.64162 16 7.66667C16 9.69173 14.3584 11.3333 12.3333 11.3333H3.66667C1.64162 11.3333 0 9.69173 0 7.66667C0 5.64162 1.64162 4 3.66667 4C5.69171 4 7.33333 5.64162 7.33333 7.66667C7.33333 8.55307 7.0188 9.36607 6.49523 10ZM3.66667 8.66667C4.21895 8.66667 4.66667 8.21893 4.66667 7.66667C4.66667 7.1144 4.21895 6.66667 3.66667 6.66667C3.11438 6.66667 2.66667 7.1144 2.66667 7.66667C2.66667 8.21893 3.11438 8.66667 3.66667 8.66667ZM12.3333 8.66667C12.8856 8.66667 13.3333 8.21893 13.3333 7.66667C13.3333 7.1144 12.8856 6.66667 12.3333 6.66667C11.7811 6.66667 11.3333 7.1144 11.3333 7.66667C11.3333 8.21893 11.7811 8.66667 12.3333 8.66667Z" fill="currentColor"/>
    </svg>
  )
}
