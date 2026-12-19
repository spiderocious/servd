import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LandscapeAiLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.14227 5.75207L3.97788 6.12919C3.85758 6.40528 3.47571 6.40528 3.35541 6.12919L3.19104 5.75207C2.89804 5.07965 2.3703 4.54427 1.71178 4.25139L1.20537 4.02615C0.931545 3.90435 0.931545 3.50587 1.20537 3.38408L1.68346 3.17143C2.35892 2.87101 2.89611 2.31582 3.18408 1.62055L3.35288 1.21302C3.47052 0.928993 3.86278 0.928993 3.98042 1.21302L4.14921 1.62055C4.43718 2.31582 4.97439 2.87101 5.64987 3.17143L6.12792 3.38408C6.40181 3.50587 6.40181 3.90435 6.12792 4.02615L5.62152 4.25139C4.963 4.54427 4.43525 5.07965 4.14227 5.75207ZM10 4L7.51353 8.14413L6 5.33333L1.33333 14H15.3333L10 4ZM9.99153 12.6667L8.2598 9.49187L9.93173 6.70533L13.1111 12.6667H9.99153ZM8.4344 12.6667H3.56562L6 8.14567L8.4344 12.6667Z" fill="currentColor"/>
    </svg>
  )
}
