import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PackageBox2Full({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#packagebox2full__clip0_6117_24434)">
      <path d="M2.99984 0.666687L0.666504 4.33335H7.33317V0.666687H2.99984ZM15.3332 4.33335H8.6665V0.666687H12.9998L15.3332 4.33335ZM0.666504 15.3334V5.66669L15.3332 5.66735V15.3334H0.666504ZM12.6665 12.6667H9.33317V11.3334H12.6665V12.6667Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="packagebox2full__clip0_6117_24434">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
