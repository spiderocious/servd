import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ZhipuAiFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.1667 2C13.1792 2 14 2.82081 14 3.83333V12.1667C14 13.1792 13.1792 14 12.1667 14H3.83333C2.82081 14 2 13.1792 2 12.1667V3.83333C2 2.82081 2.82081 2 3.83333 2H12.1667ZM8.8268 4.49284L3.87239 11.5117H7.17513L12.1295 4.49284H8.8268ZM8.77347 10.4779C8.61373 10.4779 8.46313 10.5576 8.37433 10.6862L7.79233 11.5117H11.9212V10.4779H8.77347ZM4.08073 5.52279H7.23307C7.39287 5.52275 7.54407 5.44317 7.6328 5.31445L8.20967 4.49284C8.20407 4.49284 4.0885 4.49335 4.08073 4.48893V5.52279Z" fill="currentColor"/>
    </svg>
  )
}
