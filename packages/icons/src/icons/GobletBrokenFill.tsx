import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GobletBrokenFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.61533 1.33331L7.2236 3.74391L8.95567 4.74391L7.789 6.76465L8.94367 7.43131L10.777 4.25587L9.04493 3.25587L10.1549 1.33331H11.9119L12.6603 6.57237C12.8616 7.98185 12.3124 9.19271 11.4065 10.031C10.6699 10.7125 9.69433 11.1546 8.667 11.2895V13.3333H12.0003V14.6666H4.00031V13.3333H7.33367V11.2895C6.30632 11.1546 5.33067 10.7125 4.59411 10.031C3.68821 9.19271 3.13899 7.98185 3.34035 6.57237L4.08878 1.33331H8.61533Z" fill="currentColor"/>
    </svg>
  )
}
