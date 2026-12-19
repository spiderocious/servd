import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GitPullRequestFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 3.33325H11.3333C12.0697 3.33325 12.6667 3.93021 12.6667 4.66659V10.1137C13.4435 10.3883 14 11.1291 14 11.9999C14 13.1045 13.1046 13.9999 12 13.9999C10.8954 13.9999 10 13.1045 10 11.9999C10 11.1291 10.5565 10.3883 11.3333 10.1137V4.66659H10V6.66659L7 3.99992L10 1.33325V3.33325ZM3.33333 5.88611C2.55654 5.61156 2 4.87073 2 3.99992C2 2.89535 2.89543 1.99992 4 1.99992C5.10457 1.99992 6 2.89535 6 3.99992C6 4.87073 5.44346 5.61156 4.66667 5.88611V10.1137C5.44346 10.3883 6 11.1291 6 11.9999C6 13.1045 5.10457 13.9999 4 13.9999C2.89543 13.9999 2 13.1045 2 11.9999C2 11.1291 2.55654 10.3883 3.33333 10.1137V5.88611Z" fill="currentColor"/>
    </svg>
  )
}
