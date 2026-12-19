import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function KnifeBloodFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.89559 0.938782L14.9164 12.9596C15.307 13.3501 15.307 13.9833 14.9164 14.3738C14.5259 14.7643 13.8927 14.7643 13.5022 14.3738L10.4381 11.3097L8.08103 13.6667L5.33416 10.9194L5.33435 12.6667C5.33435 13.0349 5.03588 13.3334 4.66769 13.3334C4.2995 13.3334 4.00102 13.0349 4.00102 12.6667V10C4.00102 9.63185 3.70255 9.33338 3.33435 9.33338C2.99247 9.33338 2.71068 9.59072 2.67217 9.92232L2.66769 10V10.6667C2.66769 11.0349 2.36921 11.3334 2.00102 11.3334C1.63283 11.3334 1.33435 11.0349 1.33435 10.6667L1.33441 4.80928C1.30951 3.46296 1.79135 2.10902 2.77992 1.05804L2.89559 0.938782Z" fill="currentColor"/>
    </svg>
  )
}
