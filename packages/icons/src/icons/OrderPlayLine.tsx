import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function OrderPlayLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3335 2.66658V1.37826C11.3335 1.19416 11.4828 1.04492 11.6668 1.04492C11.7448 1.04492 11.8203 1.07226 11.8802 1.12218L14.6262 3.4105C14.7676 3.52836 14.7868 3.73855 14.6689 3.87998C14.6056 3.95597 14.5118 3.99991 14.4128 3.99991H1.3335V2.66658H11.3335ZM1.3335 11.9999H14.6668V13.3333H1.3335V11.9999ZM1.3335 7.33326H14.6668V8.66659H1.3335V7.33326Z" fill="currentColor"/>
    </svg>
  )
}
