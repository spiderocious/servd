import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderCheckLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2C1.63198 2 1.3335 2.29848 1.3335 2.66667V13.3333C1.3335 13.7015 1.63198 14 2.00016 14H8.66683V12.6667H2.66683V3.33333H6.39069L7.72403 4.66667H13.3335V8.66667H14.6668V4C14.6668 3.63181 14.3684 3.33333 14.0002 3.33333H8.2763L6.94296 2H2.00016ZM10.3098 12.3098L12.6668 14.6668L15.9666 11.367L15.0238 10.4241L12.6668 12.7812L11.2526 11.367L10.3098 12.3098Z" fill="currentColor"/>
    </svg>
  )
}
