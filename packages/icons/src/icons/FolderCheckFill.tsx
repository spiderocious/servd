import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderCheckFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6668 8.66667C13.3954 8.66667 14.0785 8.86147 14.6668 9.2018V4C14.6668 3.63181 14.3684 3.33333 14.0002 3.33333H8.2763L6.94296 2H2.00016C1.63198 2 1.3335 2.29848 1.3335 2.66667V13.3333C1.3335 13.7015 1.63198 14 2.00016 14H8.89443C8.74703 13.5829 8.66683 13.1342 8.66683 12.6667C8.66683 10.4575 10.4577 8.66667 12.6668 8.66667ZM10.3098 12.3098L12.6668 14.6668L15.9666 11.367L15.0238 10.4241L12.6668 12.7812L11.2526 11.367L10.3098 12.3098Z" fill="currentColor"/>
    </svg>
  )
}
