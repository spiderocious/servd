import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileAi2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.3529 10.2129C12.4706 9.92904 12.8629 9.92904 12.9805 10.2129L13.1491 10.6205C13.4371 11.3157 13.9743 11.8708 14.6497 12.1712L15.1283 12.3842C15.4017 12.506 15.4017 12.9042 15.1283 13.0261L14.6217 13.2514C13.9633 13.5442 13.4356 14.0796 13.1426 14.752L12.9779 15.129C12.8576 15.405 12.4758 15.405 12.3555 15.129L12.1914 14.752C11.8984 14.0796 11.3701 13.5442 10.7116 13.2514L10.2051 13.0261C9.9316 12.9042 9.9316 12.506 10.2051 12.3842L10.6836 12.1712C11.359 11.8708 11.8963 11.3157 12.1843 10.6205L12.3529 10.2129ZM13.332 1.33337C13.7009 1.33347 14 1.63722 14 1.99483V8.66671H12.6667V2.66671H6.66667V6.00004H3.33333V13.3334H8.66667V14.6667H2.66211C2.29643 14.6666 2.00001 14.3667 2 13.9955V5.33337L6.00195 1.33337H13.332Z" fill="currentColor"/>
    </svg>
  )
}
