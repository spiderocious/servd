import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PoliceBadgeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.94224 7.7826C2.15739 6.79687 2.35926 5.87203 1.3335 4.33333L3.66683 1.66667C3.66683 1.66667 6.00016 2.66667 8.00016 1C10.0002 2.66667 12.3335 1.66667 12.3335 1.66667L14.6668 4.33333C13.641 5.87207 13.8429 6.79693 14.058 7.78267C14.2624 8.71873 14.4786 9.70967 13.6668 11.3333C12.8952 12.8767 11.5654 13.4151 10.3234 13.918C9.41943 14.2841 8.56203 14.6313 8.00036 15.3333C7.43863 14.6313 6.58116 14.2841 5.67716 13.9181C4.43513 13.4151 3.10522 12.8767 2.3335 11.3333C1.52162 9.70967 1.73792 8.71867 1.94224 7.7826ZM9.58523 8.515L11.1703 6.96993L8.97976 6.65164L8.0001 4.66667L7.02043 6.65164L4.82992 6.96993L6.41501 8.515L6.04082 10.6967L8.0001 9.66667L9.95936 10.6967L9.58523 8.515Z" fill="currentColor"/>
    </svg>
  )
}
