import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BrushFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.8589 4.14192L12.1517 1.58086C12.4171 1.37445 12.7946 1.39796 13.0324 1.6357L15.0285 3.63183C15.2663 3.86957 15.2898 4.24713 15.0834 4.51252L12.523 7.80445C12.7184 8.59665 12.7222 9.44798 12.4961 10.2919C11.8974 12.5264 9.87597 13.999 7.66757 13.999C5.33317 13.999 2.33317 12.9977 0.666504 11.9977C3.31969 9.99772 2.69798 8.79092 2.99984 7.66438C3.70546 5.03097 6.228 3.49282 8.8589 4.14192ZM11.1342 5.39432C11.178 5.43662 11.2211 5.47968 11.2633 5.52347L12.0196 6.27981L13.6696 4.15849L12.5058 2.99465L10.3844 4.64457L11.1342 5.39432Z" fill="currentColor"/>
    </svg>
  )
}
