import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HeartsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.5752 7.36353C12.5112 6.43438 14.0286 6.43438 14.9646 7.36353C15.9005 8.29267 15.9005 9.79913 14.9646 10.7283L11.3332 14.3333L7.70177 10.7283C6.76584 9.79913 6.76584 8.29267 7.70177 7.36353C8.6377 6.43438 10.1552 6.43438 11.0911 7.36353L11.3329 7.6034L11.5752 7.36353ZM12.8282 3.17157C13.4552 3.79985 13.8306 4.58302 13.9544 5.39657C13.066 5.23166 12.1286 5.39029 11.3332 5.872C9.89924 5.00344 8.00357 5.18513 6.76244 6.41729C5.34179 7.8276 5.30233 10.0937 6.64402 11.5515L6.76244 11.6745L8.3765 13.2773L7.3331 14.3233L1.68076 8.662C0.27787 7.09133 0.330308 4.67934 1.83808 3.17157C3.34755 1.6621 5.7633 1.61125 7.33384 3.01902C8.89984 1.61333 11.3198 1.66 12.8282 3.17157Z" fill="currentColor"/>
    </svg>
  )
}
