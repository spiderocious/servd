import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SaladFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#saladfill__clip0_6117_25182)">
      <path d="M6.66757 2.17792L4.2298 0.26825L2.97826 3.27592L0.251465 4.08746L2.55112 7.33349H4.70777C5.00668 4.93647 6.8963 3.03343 9.28697 2.71408L9.44577 1.35109L6.66757 2.17792ZM9.99984 4.00018C11.9818 4.00018 13.6272 5.44171 13.9445 7.33349H6.05515C6.37253 5.44171 8.01784 4.00018 9.99984 4.00018ZM7.99984 15.3335C4.17448 15.3335 1.03322 12.4045 0.696404 8.66682H15.3033C14.9664 12.4045 11.8252 15.3335 7.99984 15.3335Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="saladfill__clip0_6117_25182">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
