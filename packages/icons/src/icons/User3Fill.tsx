import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function User3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3332 14.6665H2.6665V13.3332C2.6665 11.4922 4.15889 9.99984 5.99984 9.99984H9.99984C11.8408 9.99984 13.3332 11.4922 13.3332 13.3332V14.6665ZM7.99984 8.6665C5.7907 8.6665 3.99984 6.87564 3.99984 4.6665C3.99984 2.45736 5.7907 0.666504 7.99984 0.666504C10.209 0.666504 11.9998 2.45736 11.9998 4.6665C11.9998 6.87564 10.209 8.6665 7.99984 8.6665Z" fill="currentColor"/>
    </svg>
  )
}
