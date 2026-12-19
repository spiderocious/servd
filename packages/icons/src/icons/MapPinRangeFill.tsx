import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MapPinRangeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33317 11.9587C4.7023 11.6306 2.6665 9.38632 2.6665 6.66659C2.6665 3.72107 5.05432 1.33325 7.99984 1.33325C10.9454 1.33325 13.3332 3.72107 13.3332 6.66659C13.3332 9.38632 11.2974 11.6306 8.6665 11.9587V13.341C11.2974 13.4025 13.3332 13.8233 13.3332 14.3333C13.3332 14.8855 10.9454 15.3333 7.99984 15.3333C5.05432 15.3333 2.6665 14.8855 2.6665 14.3333C2.6665 13.8233 4.7023 13.4025 7.33317 13.341V11.9587ZM7.99984 7.99992C8.73624 7.99992 9.33317 7.40299 9.33317 6.66659C9.33317 5.93021 8.73624 5.33325 7.99984 5.33325C7.26344 5.33325 6.6665 5.93021 6.6665 6.66659C6.6665 7.40299 7.26344 7.99992 7.99984 7.99992Z" fill="currentColor"/>
    </svg>
  )
}
