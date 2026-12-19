import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Edit2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 12.5933H4.27614L10.4853 6.38419L9.54247 5.44138L3.33333 11.6505V12.5933ZM14 13.9267H2V11.0982L10.9567 2.14155C11.2171 1.8812 11.6391 1.8812 11.8995 2.14155L13.7851 4.02717C14.0455 4.28752 14.0455 4.70963 13.7851 4.96998L6.16176 12.5933H14V13.9267ZM10.4853 4.49858L11.4281 5.44138L12.3709 4.49858L11.4281 3.55576L10.4853 4.49858Z" fill="currentColor"/>
    </svg>
  )
}
