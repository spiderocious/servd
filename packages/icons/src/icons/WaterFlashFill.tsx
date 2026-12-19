import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function WaterFlashFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.76078 4.42584L8.00343 0.183197L12.246 4.42584C14.5892 6.76901 14.5892 10.5679 12.246 12.9111C9.9029 15.2543 6.10392 15.2543 3.76078 12.9111C1.41763 10.5679 1.41763 6.76901 3.76078 4.42584ZM8.6701 7.33514V4.33514L5.67008 8.66848H7.33676V11.6685L10.3368 7.33514H8.6701Z" fill="currentColor"/>
    </svg>
  )
}
