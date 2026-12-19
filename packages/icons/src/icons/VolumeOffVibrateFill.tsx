import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VolumeOffVibrateFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.9261 2.10753L13.8689 3.05033L12.2185 4.69978L13.8689 6.35017L12.2185 7.99961L13.8689 9.65001L12.2189 11.2999L13.8689 12.9498L12.9261 13.8926L10.3333 11.2999L11.9833 9.65001L10.3333 8.00008L11.9833 6.35017L10.3333 4.70025L12.9261 2.10753ZM8.66667 13.2967C8.66667 13.4807 8.5174 13.63 8.33333 13.63C8.2564 13.63 8.1818 13.6034 8.12226 13.5547L4.59267 10.6661L2 10.6667C1.63181 10.6667 1.33334 10.3683 1.33334 10.0001V6.00009C1.33334 5.63189 1.63181 5.33342 2 5.33342L3.72241 5.33183L1.20508 2.81463L2.14788 1.87183L8.6664 8.39048L8.66667 13.2967ZM8.59133 2.49242C8.64007 2.55197 8.66667 2.62655 8.66667 2.7035V6.50486L6.188 4.02686L8.12226 2.44551C8.26473 2.32893 8.47473 2.34994 8.59133 2.49242Z" fill="currentColor"/>
    </svg>
  )
}
