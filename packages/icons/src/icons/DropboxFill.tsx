import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DropboxFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.5231 7.11216L15 9.32723L11.4987 11.5578L8 9.32889L4.50132 11.5578L1 9.32723L4.4768 7.11223L1 4.89721L4.50137 2.66663L7.99993 4.89553L11.4987 2.66663L15 4.89721L11.5231 7.11216ZM11.4741 7.11223L7.99993 4.89889L4.52579 7.11216L8 9.32549L11.4741 7.11223ZM4.52383 12.297L8.02513 10.0666L11.5265 12.297L8.02513 14.5277L4.52383 12.297Z" fill="currentColor"/>
    </svg>
  )
}
