import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuSearchFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.4117 8.6878C11.821 9.09493 11.105 9.33333 10.3333 9.33333C8.30827 9.33333 6.66667 7.69173 6.66667 5.66667C6.66667 3.64162 8.30827 2 10.3333 2C12.3584 2 14 3.64162 14 5.66667C14 6.43833 13.7616 7.15433 13.3545 7.745L15.1381 9.5286L14.1953 10.4714L12.4117 8.6878ZM2 2.66667H5.33333V4H2V2.66667ZM2 7.33333H5.33333V8.66667H2V7.33333ZM2 12H14V13.3333H2V12Z" fill="currentColor"/>
    </svg>
  )
}
