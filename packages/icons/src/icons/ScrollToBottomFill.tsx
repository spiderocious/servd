import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ScrollToBottomFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.57244 1.3335H7.42724C6.08464 1.3335 5.36466 1.51915 4.71281 1.86776C4.06096 2.21638 3.54938 2.72796 3.20077 3.3798C2.85216 4.03166 2.6665 4.75164 2.6665 6.09424V9.9061C2.6665 11.2487 2.85216 11.9687 3.20077 12.6205C3.54938 13.2724 4.06096 13.784 4.71281 14.1326C5.36466 14.4812 6.08464 14.6668 7.42724 14.6668H8.57244C9.91504 14.6668 10.635 14.4812 11.2868 14.1326C11.9387 13.784 12.4503 13.2724 12.7989 12.6205C13.1475 11.9687 13.3332 11.2487 13.3332 9.9061V6.09424C13.3332 4.75164 13.1475 4.03166 12.7989 3.3798C12.4503 2.72796 11.9387 2.21638 11.2868 1.86776C10.635 1.51915 9.91504 1.3335 8.57244 1.3335ZM7.33317 7.3335V4.00016H8.6665V7.3335H7.33317ZM5.17171 9.17216L6.11452 8.22936L8.00017 10.115L9.88577 8.22936L10.8286 9.17216L8.00017 12.0006L5.17171 9.17216Z" fill="currentColor"/>
    </svg>
  )
}
