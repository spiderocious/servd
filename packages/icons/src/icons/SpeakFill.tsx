import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SpeakFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.99984 1.33325C8.7115 1.33325 10.9505 3.357 11.289 5.97654L12.7893 8.33572C12.8881 8.49105 12.8682 8.72305 12.6394 8.82105L11.3332 9.38058V11.3333C11.3332 12.0697 10.7362 12.6666 9.99984 12.6666H8.66717L8.6665 14.6666H2.6665L2.66667 12.204C2.66672 11.4167 2.37551 10.6724 1.83684 10.0007C1.10455 9.08745 0.666504 7.92818 0.666504 6.66658C0.666504 3.72107 3.05432 1.33325 5.99984 1.33325ZM14.1022 12.0682L12.9927 11.3285C13.6289 10.3761 13.9998 9.23132 13.9998 7.99998C13.9998 6.76859 13.6289 5.62385 12.9927 4.6714L14.1022 3.93173C14.8798 5.09582 15.3332 6.49495 15.3332 7.99998C15.3332 9.50498 14.8798 10.9041 14.1022 12.0682Z" fill="currentColor"/>
    </svg>
  )
}
