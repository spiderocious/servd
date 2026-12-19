import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RecordMailLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.5048 10C8.9812 9.36607 8.66667 8.55307 8.66667 7.66667C8.66667 5.64162 10.3083 4 12.3333 4C14.3584 4 16 5.64162 16 7.66667C16 9.69173 14.3584 11.3333 12.3333 11.3333H3.66667C1.64162 11.3333 0 9.69173 0 7.66667C0 5.64162 1.64162 4 3.66667 4C5.69171 4 7.33333 5.64162 7.33333 7.66667C7.33333 8.55307 7.0188 9.36607 6.49523 10H9.5048ZM3.66667 10C4.95533 10 6 8.95533 6 7.66667C6 6.378 4.95533 5.33333 3.66667 5.33333C2.378 5.33333 1.33333 6.378 1.33333 7.66667C1.33333 8.95533 2.378 10 3.66667 10ZM12.3333 10C13.622 10 14.6667 8.95533 14.6667 7.66667C14.6667 6.378 13.622 5.33333 12.3333 5.33333C11.0447 5.33333 10 6.378 10 7.66667C10 8.95533 11.0447 10 12.3333 10Z" fill="currentColor"/>
    </svg>
  )
}
