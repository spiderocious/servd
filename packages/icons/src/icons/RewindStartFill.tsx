import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RewindStartFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.33317 2.66675C0.964984 2.66675 0.666504 2.96523 0.666504 3.33341V12.6667C0.666504 13.0349 0.964984 13.3334 1.33317 13.3334C1.70136 13.3334 1.99984 13.0349 1.99984 12.6667V8.88888L8.1483 12.9878C8.20304 13.0243 8.26737 13.0438 8.33317 13.0438C8.5173 13.0438 8.6665 12.8946 8.6665 12.7105V8.88888L14.815 12.9878C14.8697 13.0243 14.934 13.0438 14.9998 13.0438C15.184 13.0438 15.3332 12.8946 15.3332 12.7105V3.2895C15.3332 3.22369 15.3137 3.15936 15.2772 3.10461C15.1751 2.95143 14.9681 2.91003 14.815 3.01215L8.6665 7.11108V3.2895C8.6665 3.22369 8.64704 3.15936 8.61057 3.10461C8.50844 2.95143 8.30144 2.91003 8.1483 3.01215L1.99984 7.11115V3.33341C1.99984 2.96523 1.70136 2.66675 1.33317 2.66675Z" fill="currentColor"/>
    </svg>
  )
}
