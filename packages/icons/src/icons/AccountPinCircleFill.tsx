import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AccountPinCircleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#accountpincirclefill__clip0_6117_27467)">
      <path d="M9.50403 14.4963L8.00016 16.0002L6.49627 14.4963C3.53977 13.8138 1.3335 11.163 1.3335 8.00016C1.3335 4.32016 4.32016 1.3335 8.00016 1.3335C11.6802 1.3335 14.6668 4.32016 14.6668 8.00016C14.6668 11.163 12.4606 13.8138 9.50403 14.4963ZM4.01571 10.2777C4.99405 11.7381 6.46357 12.6668 8.10663 12.6668C9.7497 12.6668 11.2192 11.7381 12.1976 10.2777C11.1258 9.2783 9.68763 8.66683 8.10663 8.66683C6.52564 8.66683 5.08746 9.2783 4.01571 10.2777ZM8.00016 7.3335C9.10476 7.3335 10.0002 6.43806 10.0002 5.3335C10.0002 4.22893 9.10476 3.3335 8.00016 3.3335C6.89556 3.3335 6.00016 4.22893 6.00016 5.3335C6.00016 6.43806 6.89556 7.3335 8.00016 7.3335Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="accountpincirclefill__clip0_6117_27467">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
