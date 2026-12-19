import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PackageBoxCheckFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#packageboxcheckfill__clip0_6117_24452)">
      <path d="M7.3335 0.620422V4.15493H0.993223L3.37272 0.620422H7.3335ZM15.0071 4.15493H8.66683V0.620422H12.6272L15.0071 4.15493ZM0.958496 5.48826H15.0418V15.2872H0.958496V5.48826ZM11.4504 8.39965L11.8501 7.86611L10.783 7.06671L10.3833 7.60031L7.5845 11.3365L5.98318 10.137L5.44962 9.73725L4.65024 10.8044L5.18381 11.2041L7.3187 12.8033L7.85223 13.203L8.25196 12.6694L11.4504 8.39965Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="packageboxcheckfill__clip0_6117_24452">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
