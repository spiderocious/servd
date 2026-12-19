import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LinkedinBoxLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66715 2H13.3338C13.702 2 14.0005 2.29848 14.0005 2.66667V13.3333C14.0005 13.7015 13.702 14 13.3338 14H2.66715C2.29896 14 2.00049 13.7015 2.00049 13.3333V2.66667C2.00049 2.29848 2.29896 2 2.66715 2ZM3.33382 3.33333V12.6667H12.6672V3.33333H3.33382ZM5.00049 6C4.4482 6 4.00049 5.55229 4.00049 5C4.00049 4.44771 4.4482 4 5.00049 4C5.55277 4 6.00049 4.44771 6.00049 5C6.00049 5.55229 5.55277 6 5.00049 6ZM4.33382 6.66667H5.66716V11.6667H4.33382V6.66667ZM8.0005 6.953C8.3901 6.57689 8.84417 6.33333 9.33384 6.33333C10.7145 6.33333 11.6672 7.4526 11.6672 8.83333V11.6667H10.3338V8.83333C10.3338 8.189 9.8115 7.66667 9.16717 7.66667C8.52284 7.66667 8.0005 8.189 8.0005 8.83333V11.6667H6.66717V6.66667H8.0005V6.953Z" fill="currentColor"/>
    </svg>
  )
}
