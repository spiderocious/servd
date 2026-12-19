import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DualSim2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.99984 1.33337L13.1379 4.47145C13.2629 4.59647 13.3332 4.76604 13.3332 4.94285V14C13.3332 14.3682 13.0347 14.6667 12.6665 14.6667H3.33317C2.96498 14.6667 2.6665 14.3682 2.6665 14V2.00004C2.6665 1.63185 2.96498 1.33337 3.33317 1.33337H9.99984ZM9.44717 2.66671H3.99984V13.3334H11.9998V5.21937L9.44717 2.66671ZM7.99984 5.00004C9.10444 5.00004 9.99984 5.89547 9.99984 7.00004C9.99984 7.58944 9.74484 8.11937 9.33917 8.48537L9.33404 8.48004L9.3381 8.48631L8.3967 9.33337H9.99984V10.6667H5.99984L5.99934 9.69804L8.4459 7.49544C8.58137 7.37337 8.6665 7.19664 8.6665 7.00004C8.6665 6.63185 8.36804 6.33337 7.99984 6.33337C7.63164 6.33337 7.33317 6.63185 7.33317 7.00004H5.99984C5.99984 5.89547 6.89524 5.00004 7.99984 5.00004Z" fill="currentColor"/>
    </svg>
  )
}
