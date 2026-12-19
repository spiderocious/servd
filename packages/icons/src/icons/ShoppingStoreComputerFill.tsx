import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingStoreComputerFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.00694 0.680969H12.9937L13.178 1.0495L14.5538 3.80115L14.6242 3.94191V5.71624C14.6242 6.97745 13.6018 7.99985 12.3406 7.99985C11.3283 7.99985 10.4699 7.34125 10.1704 6.4292C9.87097 7.34125 9.01257 7.99985 8.0003 7.99985C6.9881 7.99985 6.12966 7.34125 5.8302 6.4292C5.53073 7.34125 4.67232 7.99985 3.66008 7.99985C2.39888 7.99985 1.37646 6.97745 1.37646 5.71624V3.94191L1.44685 3.80115L2.82267 1.0495L3.00694 0.680969ZM3.33366 9.33318V11.3332H12.667V9.33318H14.0003V12.6665H9.0003V13.9998H11.3336V15.3332H4.66699V13.9998H7.0003V12.6665H2.00032V9.33318H3.33366Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/>
    </svg>
  )
}
