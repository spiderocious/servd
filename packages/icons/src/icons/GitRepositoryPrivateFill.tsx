import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GitRepositoryPrivateFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12 5.33342H13.3333C13.7015 5.33342 14 5.6319 14 6.00008V14.0001C14 14.3683 13.7015 14.6667 13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3683 2 14.0001V6.00008C2 5.6319 2.29848 5.33342 2.66667 5.33342H4V4.66675C4 2.45761 5.79086 0.666748 8 0.666748C10.2091 0.666748 12 2.45761 12 4.66675V5.33342ZM10.6667 5.33342V4.66675C10.6667 3.19399 9.47273 2.00008 8 2.00008C6.52724 2.00008 5.33333 3.19399 5.33333 4.66675V5.33342H10.6667ZM4.66667 7.33342V8.66675H6V7.33342H4.66667ZM4.66667 9.33342V10.6667H6V9.33342H4.66667ZM4.66667 11.3334V12.6667H6V11.3334H4.66667Z" fill="currentColor"/>
    </svg>
  )
}
