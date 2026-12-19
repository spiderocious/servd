import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CentosFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 8.70717L10.9802 11.6874L8.00016 14.6667L5.02016 11.6867L8.00016 8.70717ZM2.66662 10.7472L5.25262 13.3332L2.66683 13.3334L2.66662 10.7472ZM13.3333 10.7472L13.3335 13.3334L10.7473 13.3332L13.3333 10.7472ZM11.6868 5.02004L14.6668 8.00004L11.6875 10.98L8.7073 8.00004L11.6868 5.02004ZM4.3135 5.02004L7.29303 8.00004L4.31283 10.9794L1.3335 8.00004L4.3135 5.02004ZM8.00016 1.33337L10.9795 4.31271L8.00016 7.29291L5.02016 4.31337L8.00016 1.33337ZM5.25262 2.66649L2.66662 5.25249L2.66683 2.66671L5.25262 2.66649ZM13.3335 2.66671L13.3333 5.25249L10.7473 2.66649L13.3335 2.66671Z" fill="currentColor"/>
    </svg>
  )
}
