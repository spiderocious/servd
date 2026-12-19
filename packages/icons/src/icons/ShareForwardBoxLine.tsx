import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShareForwardBoxLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.00016 1.9998V3.33313H2.66683V12.6665H13.3335V6.66647H14.6668V13.3331C14.6668 13.7013 14.3684 13.9998 14.0002 13.9998H2.00016C1.63198 13.9998 1.3335 13.7013 1.3335 13.3331V2.66647C1.3335 2.29828 1.63198 1.9998 2.00016 1.9998H6.00016ZM12.6333 3.33313L10.6668 1.36664L11.6096 0.423828L15.1694 3.98363C15.3256 4.13983 15.3256 4.3931 15.1694 4.54931C15.0944 4.62433 14.9927 4.66647 14.8866 4.66647H9.3335C8.5971 4.66647 8.00016 5.26342 8.00016 5.9998V9.9998H6.66683V5.9998C6.66683 4.52704 7.86076 3.33313 9.3335 3.33313H12.6333Z" fill="currentColor"/>
    </svg>
  )
}
