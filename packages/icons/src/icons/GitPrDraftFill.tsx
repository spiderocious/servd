import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GitPrDraftFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66667 5.88619C5.44346 5.61164 6 4.87081 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 4.87081 2.55654 5.61164 3.33333 5.88619V10.1138C2.55654 10.3883 2 11.1292 2 12C2 13.1046 2.89543 14 4 14C5.10457 14 6 13.1046 6 12C6 11.1292 5.44346 10.3883 4.66667 10.1138V5.88619ZM14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12ZM12 5C12.5523 5 13 4.55229 13 4C13 3.44771 12.5523 3 12 3C11.4477 3 11 3.44771 11 4C11 4.55229 11.4477 5 12 5ZM13 7.66667C13 8.21893 12.5523 8.66667 12 8.66667C11.4477 8.66667 11 8.21893 11 7.66667C11 7.1144 11.4477 6.66667 12 6.66667C12.5523 6.66667 13 7.1144 13 7.66667Z" fill="currentColor"/>
    </svg>
  )
}
