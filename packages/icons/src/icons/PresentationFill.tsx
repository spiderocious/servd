import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PresentationFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33333 2.66659C5.33333 3.40297 4.73638 3.99992 4 3.99992C3.26362 3.99992 2.66667 3.40297 2.66667 2.66659C2.66667 1.93021 3.26362 1.33325 4 1.33325C4.73638 1.33325 5.33333 1.93021 5.33333 2.66659ZM3.33333 10.6666V14.6666H2V6.66658C2 5.56202 2.89543 4.66658 4 4.66658C4.54706 4.66658 5.04282 4.88622 5.4039 5.24214L6.98687 6.73705L8.52873 5.19518L9.47153 6.13799L7.0134 8.59612L6 7.63905V14.6666H4.66667V10.6666H3.33333ZM6.66667 3.33325H12.6667V9.33325H6.66667V10.6666H9.57693L11.4593 14.6666H12.9329L11.0505 10.6666H13.3333C13.7015 10.6666 14 10.3681 14 9.99992V2.66659C14 2.2984 13.7015 1.99992 13.3333 1.99992H6.66667V3.33325Z" fill="currentColor"/>
    </svg>
  )
}
