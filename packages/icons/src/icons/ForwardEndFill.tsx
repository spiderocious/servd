import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ForwardEndFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6665 2.66675C14.2983 2.66675 13.9998 2.96523 13.9998 3.33341V7.11108L7.85144 3.01212C7.79664 2.97561 7.7323 2.95613 7.6665 2.95613C7.48244 2.95613 7.33317 3.10537 7.33317 3.28947V7.11108L1.18474 3.01212C1.12998 2.97561 1.06564 2.95613 0.999837 2.95613C0.815744 2.95613 0.666504 3.10537 0.666504 3.28947V12.7105C0.666504 12.7763 0.685984 12.8406 0.722484 12.8953C0.824604 13.0485 1.03156 13.0899 1.18474 12.9878L7.33317 8.88888V12.7105C7.33317 12.7763 7.35264 12.8406 7.38917 12.8953C7.4913 13.0485 7.69824 13.0899 7.85144 12.9878L13.9998 8.88888V12.6667C13.9998 13.0349 14.2983 13.3334 14.6665 13.3334C15.0347 13.3334 15.3332 13.0349 15.3332 12.6667V3.33341C15.3332 2.96523 15.0347 2.66675 14.6665 2.66675Z" fill="currentColor"/>
    </svg>
  )
}
