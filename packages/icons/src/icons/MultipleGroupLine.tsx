import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MultipleGroupLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.50022 10.1108C3.24096 10.1108 1.61133 11.5077 1.61133 11.5077V13.7775H11.3891V11.5077C11.3891 11.5077 9.75946 10.1108 6.50022 10.1108Z" strokeWidth="1.33333" stroke="currentColor"/>
      <path d="M4.05615 5.83348C4.05615 6.15441 4.11936 6.4722 4.24218 6.7687C4.36499 7.0652 4.545 7.3346 4.77193 7.56153C4.99887 7.78846 5.26827 7.96847 5.56477 8.09129C5.86127 8.2141 6.17906 8.27732 6.49999 8.27732C6.82091 8.27732 7.1387 8.2141 7.4352 8.09129C7.7317 7.96847 8.00111 7.78846 8.22804 7.56153C8.45497 7.3346 8.63498 7.0652 8.75779 6.7687C8.88061 6.4722 8.94382 6.15441 8.94382 5.83348C8.94382 5.18534 8.68634 4.56374 8.22804 4.10543C7.76973 3.64712 7.14813 3.38965 6.49999 3.38965C5.85184 3.38965 5.23024 3.64712 4.77193 4.10543C4.31363 4.56374 4.05615 5.18534 4.05615 5.83348Z" strokeWidth="1.33333" stroke="currentColor"/>
      <path d="M10.167 8.27783C13.4262 8.27783 15.0559 9.67465 15.0559 9.67465V11.9445H12.917" strokeWidth="1.33333" stroke="currentColor"/>
      <path d="M10.1668 6.44451C11.5166 6.44451 12.6108 5.35032 12.6108 4.00057C12.6108 2.65083 11.5166 1.55664 10.1668 1.55664C9.43667 1.55664 8.78132 1.87683 8.3335 2.38446" strokeWidth="1.33333" stroke="currentColor"/>
    </svg>
  )
}
