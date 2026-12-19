import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GatsbyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00067 1.33337C4.33399 1.33337 1.33398 4.33337 1.33398 8.00004C1.33398 11.6667 4.33399 14.6667 8.00067 14.6667C11.6673 14.6667 14.6673 11.6667 14.6673 8.00004C14.6673 4.33337 11.6673 1.33337 8.00067 1.33337ZM4.28637 11.7143C3.28637 10.7143 2.76256 9.38097 2.76256 8.09531L7.95313 13.2381C6.61982 13.1905 5.28648 12.7143 4.28637 11.7143ZM9.1434 13.0953L2.9054 6.85717C3.42923 4.52385 5.52454 2.76195 8.00067 2.76195C9.7626 2.76195 11.2865 3.61909 12.2387 4.90479L11.5245 5.52385C10.7148 4.42863 9.42927 3.71433 8.00067 3.71433C6.14342 3.71433 4.57206 4.90479 3.95304 6.57146L9.42926 12.0476C10.8101 11.5714 11.8579 10.381 12.1912 8.95244H9.9054V8.00004H13.2387C13.2387 10.4762 11.4767 12.5714 9.1434 13.0953Z" fill="currentColor"/>
    </svg>
  )
}
