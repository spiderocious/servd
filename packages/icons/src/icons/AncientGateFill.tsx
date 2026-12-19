import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AncientGateFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.64257 2H11.3571C11.5228 3.148 12.5066 4 13.6665 4C13.888 4 14.1082 3.96847 14.3208 3.90637C14.198 5.09591 13.1957 6 11.9998 6H3.99984C2.80398 6 1.8017 5.09591 1.67885 3.90638C1.89141 3.96847 2.11172 4 2.33317 4C3.49307 4 4.47687 3.148 4.64257 2ZM15.3189 7.4076C15.028 7.57273 14.6916 7.667 14.3332 7.667C13.5929 7.667 12.9466 7.2648 12.6007 6.667H3.39894C3.05313 7.2648 2.40678 7.667 1.6665 7.667C1.30808 7.667 0.971691 7.57273 0.680757 7.4076C0.671337 7.49273 0.666504 7.57933 0.666504 7.667C0.666504 8.5978 1.21152 9.40127 1.99984 9.7758V14H5.99984V12.6667C5.99984 11.5621 6.8953 10.6667 7.99984 10.6667C9.10444 10.6667 9.99984 11.5621 9.99984 12.6667V14H13.9998V9.7758C14.7882 9.40127 15.3332 8.5978 15.3332 7.667C15.3332 7.57933 15.3283 7.49273 15.3189 7.4076Z" fill="currentColor"/>
    </svg>
  )
}
