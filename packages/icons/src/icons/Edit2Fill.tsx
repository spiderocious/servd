import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Edit2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.16176 12.6644H14V13.9977H2V11.1693L8.59967 4.56961L11.4281 7.39806L6.16176 12.6644ZM9.54247 3.62681L10.9567 2.21259C11.2171 1.95225 11.6391 1.95225 11.8995 2.21259L13.7851 4.09821C14.0455 4.35856 14.0455 4.78067 13.7851 5.04102L12.3709 6.45523L9.54247 3.62681Z" fill="currentColor"/>
    </svg>
  )
}
