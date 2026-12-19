import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TShirtLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.67583 3.33339L11.4136 1.59566C11.6739 1.3353 12.096 1.3353 12.3564 1.59566L15.1848 4.42408C15.4452 4.68443 15.4452 5.10654 15.1848 5.36689L12.666 7.88567V14.0001C12.666 14.3683 12.3676 14.6667 11.9994 14.6667H3.99936C3.63118 14.6667 3.3327 14.3683 3.3327 14.0001V7.88567L0.813916 5.36689C0.553565 5.10654 0.553565 4.68443 0.813916 4.42408L3.64234 1.59566C3.90269 1.3353 4.3248 1.3353 4.58515 1.59566L6.32288 3.33339H9.67583ZM10.2281 4.66672H5.7706L4.11374 3.00987L2.22813 4.89549L4.66603 7.3334V13.3334H11.3327V7.3334L13.7706 4.89549L11.885 3.00987L10.2281 4.66672Z" fill="currentColor"/>
    </svg>
  )
}
