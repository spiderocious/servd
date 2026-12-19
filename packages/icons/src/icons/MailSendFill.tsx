import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailSendFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.33333 3.66667V2.66227C1.33333 2.29651 1.63687 2 1.99453 2H14.0055C14.3707 2 14.6667 2.29663 14.6667 2.66227V13.3377C14.6667 13.7035 14.3631 14 14.0055 14H1.99453C1.62937 14 1.33333 13.7034 1.33333 13.3377V12.6667H13.3333V4.86667L8 9.66667L1.33333 3.66667ZM0 6.66667H3.33333V8H0V6.66667ZM0 10H5.33333V11.3333H0V10Z" fill="currentColor"/>
    </svg>
  )
}
