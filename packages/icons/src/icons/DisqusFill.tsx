import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DisqusFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 1.33337C11.6819 1.33337 14.6667 4.31814 14.6667 8.00004C14.6667 11.6819 11.6819 14.6667 8 14.6667C6.31345 14.6667 4.77317 14.0404 3.59904 13.0078L1 13.3334L1.94903 10.8021C1.55388 9.95024 1.33333 9.00091 1.33333 8.00004C1.33333 4.31814 4.3181 1.33337 8 1.33337ZM5.33333 4.66691V11.3336H7.82233L7.99727 11.3309C10.2476 11.2619 11.5555 9.85657 11.5555 7.98097V7.96244L11.553 7.81917C11.4871 5.97093 10.1405 4.66691 7.85973 4.66691H5.33333ZM7.8876 6.30533C8.97293 6.30533 9.69333 6.92411 9.69333 7.99124V8.00984L9.69013 8.13191C9.6374 9.13197 8.9312 9.69564 7.8876 9.69564H7.14867V6.30533H7.8876Z" fill="currentColor"/>
    </svg>
  )
}
