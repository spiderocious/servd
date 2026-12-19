import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BloggerFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.2149 6.48574H12.486C12.0935 6.48574 11.757 6.14929 11.757 5.75677C11.757 3.682 10.0747 1.99976 8 1.99976H5.75701C3.68224 1.99976 2 3.682 2 5.75677V10.2428C2 12.3175 3.68224 13.9998 5.75701 13.9998H10.243C12.3177 13.9998 14 12.3175 14 10.2428V7.27076C14 6.82216 13.6635 6.48574 13.2149 6.48574ZM5.70093 5.0278H8.39253C8.78507 5.0278 9.12147 5.36424 9.12147 5.75677C9.12147 6.14929 8.78507 6.48574 8.39253 6.48574H5.70093C5.30841 6.48574 4.97196 6.14929 4.97196 5.75677C4.97196 5.36424 5.30841 5.0278 5.70093 5.0278ZM10.2991 10.9717H5.75701C5.36449 10.9717 5.02804 10.6353 5.02804 10.2428C5.02804 9.85023 5.36449 9.51376 5.75701 9.51376H10.2991C10.6916 9.51376 11.0281 9.85023 11.0281 10.2428C11.0281 10.6353 10.6916 10.9717 10.2991 10.9717Z" fill="currentColor"/>
    </svg>
  )
}
