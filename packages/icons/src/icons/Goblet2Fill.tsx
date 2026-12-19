import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Goblet2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.08878 1.33331L3.34035 6.57237C3.13899 7.98185 3.68821 9.19271 4.59411 10.031C5.33067 10.7125 6.30632 11.1546 7.33367 11.2895V13.3333H4.00031V14.6666H12.0003V13.3333H8.667V11.2895C9.69433 11.1546 10.6699 10.7125 11.4065 10.031C12.3124 9.19271 12.8616 7.98185 12.6603 6.57237L11.9119 1.33331H4.08878ZM6.66687 4.66665C6.11291 4.66673 5.44159 4.82827 4.91415 4.98384L5.24517 2.66665H10.7555L11.0823 4.95425C10.5232 5.13792 9.92647 5.33331 9.33367 5.33331C8.40553 5.33331 7.6184 4.6665 6.66687 4.66665Z" fill="currentColor"/>
    </svg>
  )
}
