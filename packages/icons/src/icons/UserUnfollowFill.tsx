import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UserUnfollowFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33317 9.50117V14.6665H2.6665C2.6665 11.721 5.05432 9.33317 7.99984 9.33317C8.46024 9.33317 8.90704 9.3915 9.33317 9.50117ZM7.99984 8.6665C5.78984 8.6665 3.99984 6.8765 3.99984 4.6665C3.99984 2.4565 5.78984 0.666504 7.99984 0.666504C10.2098 0.666504 11.9998 2.4565 11.9998 4.6665C11.9998 6.8765 10.2098 8.6665 7.99984 8.6665ZM12.6665 11.057L14.0807 9.64284L15.0235 10.5856L13.6093 11.9998L15.0235 13.414L14.0807 14.3568L12.6665 12.9426L11.2523 14.3568L10.3095 13.414L11.7237 11.9998L10.3095 10.5856L11.2523 9.64284L12.6665 11.057Z" fill="currentColor"/>
    </svg>
  )
}
