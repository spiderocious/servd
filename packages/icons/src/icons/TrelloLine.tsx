import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TrelloLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33382 3.33333V12.6667H12.6672V3.33333H3.33382ZM3.33382 2H12.6672C13.4035 2 14.0005 2.59695 14.0005 3.33333V12.6667C14.0005 13.4031 13.4035 14 12.6672 14H3.33382C2.59744 14 2.00049 13.4031 2.00049 12.6667V3.33333C2.00049 2.59695 2.59744 2 3.33382 2ZM5.33382 4.66667H6.66717C7.03537 4.66667 7.33384 4.96515 7.33384 5.33333V10.6667C7.33384 11.0349 7.03537 11.3333 6.66717 11.3333H5.33382C4.96563 11.3333 4.66715 11.0349 4.66715 10.6667V5.33333C4.66715 4.96515 4.96563 4.66667 5.33382 4.66667ZM9.33384 4.66667H10.6672C11.0354 4.66667 11.3338 4.96515 11.3338 5.33333V8C11.3338 8.3682 11.0354 8.66667 10.6672 8.66667H9.33384C8.96564 8.66667 8.66717 8.3682 8.66717 8V5.33333C8.66717 4.96515 8.96564 4.66667 9.33384 4.66667Z" fill="currentColor"/>
    </svg>
  )
}
