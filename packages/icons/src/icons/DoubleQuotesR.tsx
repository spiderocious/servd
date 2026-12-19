import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DoubleQuotesR({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.9446 4.4526C13.6314 5.1817 14.0002 5.99999 14.0002 7.32646C14.0002 9.65939 12.3626 11.7509 9.97983 12.7845L9.38469 11.8661C11.6082 10.6631 12.0428 9.10259 12.2165 8.11866C11.8585 8.30379 11.3898 8.36886 10.9304 8.32632C9.72749 8.21479 8.77943 7.22726 8.77943 5.99999C8.77943 4.71132 9.82409 3.66666 11.1128 3.66666C11.8282 3.66666 12.5122 3.99362 12.9446 4.4526ZM6.27795 4.4526C6.96476 5.1817 7.33356 5.99999 7.33356 7.32646C7.33356 9.65939 5.69589 11.7509 3.31317 12.7845L2.71804 11.8661C4.94153 10.6631 5.37611 9.10259 5.54981 8.11866C5.19181 8.30379 4.72317 8.36886 4.26375 8.32632C3.06084 8.21479 2.11279 7.22726 2.11279 5.99999C2.11279 4.71132 3.15746 3.66666 4.44613 3.66666C5.16149 3.66666 5.84559 3.99362 6.27795 4.4526Z" fill="currentColor"/>
    </svg>
  )
}
