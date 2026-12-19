import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderShield2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 6.66667H8.00016V11.5882C8.00016 12.5271 8.42116 13.4106 9.1371 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V6.66667ZM9.3335 8H14.6668V11.5882C14.6668 12.1857 14.3698 12.7437 13.8752 13.0752L12.0002 14.3319L10.1252 13.0752C9.63056 12.7437 9.3335 12.1857 9.3335 11.5882V8Z" fill="currentColor"/>
    </svg>
  )
}
