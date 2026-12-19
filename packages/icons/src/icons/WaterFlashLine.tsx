import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function WaterFlashLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00343 2.06882L4.70359 5.36864C2.88114 7.19108 2.88114 10.1459 4.70359 11.9683C6.52604 13.7907 9.48083 13.7907 11.3032 11.9683C13.1257 10.1459 13.1257 7.19108 11.3032 5.36865L8.00343 2.06882ZM8.00343 0.183197L12.246 4.42584C14.5892 6.76901 14.5892 10.5679 12.246 12.9111C9.9029 15.2543 6.10392 15.2543 3.76078 12.9111C1.41763 10.5679 1.41763 6.76901 3.76078 4.42584L8.00343 0.183197ZM8.6701 7.33514H10.3368L7.33676 11.6685V8.66848H5.67008L8.6701 4.33514V7.33514Z" fill="currentColor"/>
    </svg>
  )
}
