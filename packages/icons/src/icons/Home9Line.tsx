import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Home9Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.38763 1.79093C8.15583 1.62535 7.84443 1.62535 7.61263 1.79093L1.2793 6.31473L2.05428 7.39968L8.0001 3.15268L13.946 7.39968L14.721 6.31473L8.38763 1.79093ZM13.0543 8.45761L8.38763 5.12426C8.15583 4.95869 7.84443 4.95869 7.61263 5.12426L2.94596 8.45761C2.77077 8.58275 2.66679 8.78475 2.66679 9.00008V13.3334C2.66679 13.7016 2.96526 14.0001 3.33346 14.0001H12.6668C13.035 14.0001 13.3334 13.7016 13.3334 13.3334V9.00008C13.3334 8.78475 13.2295 8.58275 13.0543 8.45761ZM4.00012 12.6667V9.34315L8.0001 6.48601L12.0001 9.34315V12.6667H4.00012Z" fill="currentColor"/>
    </svg>
  )
}
