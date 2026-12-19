import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GitRepositoryPrivateLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4 6.66675V13.3334H12.6667V6.66675H4ZM12 5.33342H13.3333C13.7015 5.33342 14 5.6319 14 6.00008V14.0001C14 14.3683 13.7015 14.6667 13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3683 2 14.0001V6.00008C2 5.6319 2.29848 5.33342 2.66667 5.33342H4V4.66675C4 2.45761 5.79086 0.666748 8 0.666748C10.2091 0.666748 12 2.45761 12 4.66675V5.33342ZM10.6667 5.33342V4.66675C10.6667 3.19399 9.47273 2.00008 8 2.00008C6.52724 2.00008 5.33333 3.19399 5.33333 4.66675V5.33342H10.6667ZM4.66667 7.33342H6V8.66675H4.66667V7.33342ZM4.66667 9.33342H6V10.6667H4.66667V9.33342ZM4.66667 11.3334H6V12.6667H4.66667V11.3334Z" fill="currentColor"/>
    </svg>
  )
}
