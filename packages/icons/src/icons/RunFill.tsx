import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RunFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.55307 5.85991L5.33315 6.30392V8.66667H3.99982V5.36667H4.00983L7.5221 4.08831C7.68477 4.0257 7.8613 3.99441 8.04303 4.00053C8.78397 4.01875 9.43463 4.50445 9.66097 5.21357C9.78517 5.60287 9.8985 5.86557 10.0008 6.00167C10.609 6.81033 11.5767 7.33333 12.6665 7.33333V8.66667C11.2167 8.66667 9.92137 8.00553 9.06543 6.9684L8.67783 9.16647L9.99983 10.4467V15.3333H8.6665V11.3428L7.3003 10.0181L6.6685 12.8835L2.07275 12.0732L2.30428 10.7601L5.58697 11.3389L6.55307 5.85991ZM8.99983 3.66667C8.26343 3.66667 7.6665 3.06971 7.6665 2.33333C7.6665 1.59695 8.26343 1 8.99983 1C9.73623 1 10.3332 1.59695 10.3332 2.33333C10.3332 3.06971 9.73623 3.66667 8.99983 3.66667Z" fill="currentColor"/>
    </svg>
  )
}
