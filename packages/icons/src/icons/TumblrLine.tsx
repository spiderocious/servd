import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TumblrLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33415 5.33325C6.05091 5.33325 7.66569 4.88438 7.66569 2.33325V1.33325H8.66563V5.33325H12.0008V6.66659H8.66563V8.60599C8.66769 10.2603 8.66769 11.0639 8.66749 11.3333C8.66629 12.8055 9.74436 13.5999 11.8576 13.5999V14.6666C11.4341 14.6661 10.9358 14.6661 10.3626 14.6666C8.76129 14.6681 7.33229 13.3099 7.33229 11.6363V6.66659H4.66748V5.33325H5.33415Z" fill="currentColor"/>
    </svg>
  )
}
