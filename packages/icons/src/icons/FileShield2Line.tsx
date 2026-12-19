import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileShield2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33333 6.00004V2.66671H3.33333V13.3334H7.37087C7.5892 13.6114 7.85353 13.8565 8.15733 14.0566L9.084 14.6667H2.66227C2.29663 14.6667 2 14.3707 2 14.0055V1.99457C2 1.63691 2.29913 1.33337 2.66814 1.33337H9.99787L14 5.33337V6.00004H9.33333ZM8 7.33337H14V11.2994C14 11.9598 13.6658 12.5766 13.1094 12.943L11 14.3319L8.8906 12.943C8.3342 12.5766 8 11.9598 8 11.2994V7.33337ZM9.33333 11.2994C9.33333 11.5102 9.44107 11.709 9.62387 11.8294L11 12.7355L12.3761 11.8294C12.5589 11.709 12.6667 11.5102 12.6667 11.2994V8.66671H9.33333V11.2994Z" fill="currentColor"/>
    </svg>
  )
}
