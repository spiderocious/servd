import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ServiceFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.41436 6.98613C9.15403 6.72573 8.7319 6.72573 8.47156 6.98613L8.00016 7.45753C7.47943 7.9782 6.63522 7.9782 6.11452 7.45753C5.59382 6.9368 5.59382 6.09259 6.11452 5.57189L9.8683 1.81712C11.2709 1.49982 12.8007 1.88717 13.8927 2.97917C15.5056 4.59207 15.5812 7.16013 14.1196 8.8626L12.7142 10.2859L9.41436 6.98613ZM2.10758 2.97917C3.55651 1.53024 5.77624 1.32189 7.44683 2.35411L5.17171 4.62908C4.13032 5.67048 4.13032 7.35893 5.17171 8.40033C6.18156 9.41013 7.79983 9.44073 8.8465 8.49213L8.94296 8.40033L11.7714 11.2287L8.94296 14.0572C8.42223 14.5779 7.57803 14.5779 7.05736 14.0572L2.10758 9.1074C0.415311 7.41513 0.415311 4.67143 2.10758 2.97917Z" fill="currentColor"/>
    </svg>
  )
}
