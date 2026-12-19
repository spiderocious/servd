import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function QuestionnaireFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.3032 12.6667L1.3335 15V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V12C14.6668 12.3682 14.3684 12.6667 14.0002 12.6667H4.3032ZM7.3335 9.33333V10.6667H8.66683V9.33333H7.3335ZM5.7117 5.87564L7.01936 6.13718C7.11056 5.67882 7.51503 5.33333 8.00016 5.33333C8.55243 5.33333 9.00016 5.78105 9.00016 6.33333C9.00016 6.8856 8.55243 7.33333 8.00016 7.33333H7.3335V8.66667H8.00016C9.28883 8.66667 10.3335 7.622 10.3335 6.33333C10.3335 5.04467 9.28883 4 8.00016 4C6.86816 4 5.92441 4.80613 5.7117 5.87564Z" fill="currentColor"/>
    </svg>
  )
}
