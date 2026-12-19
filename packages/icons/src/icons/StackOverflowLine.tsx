import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StackOverflowLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0008 13.3349V9.99998H13.3342V14.6683H2.66748V9.99998H4.00081V13.3349H12.0008ZM5.00081 12V10.6666H11.0008V12H5.00081ZM5.05216 9.07972L5.28369 7.76658L11.1926 8.80852L10.961 10.1216L5.05216 9.07972ZM6.1412 5.41064L6.80789 4.25594L12.004 7.25592L11.3374 8.41065L6.1412 5.41064ZM8.41943 2.33532L9.44083 1.47827L13.2976 6.07454L12.2762 6.93158L8.41943 2.33532Z" fill="currentColor"/>
    </svg>
  )
}
