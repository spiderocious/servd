import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Drinks2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66667 1.33333H4.88198L5.68198 3.33333H2V4.66667H3.41177L3.96309 14.0391C3.98381 14.3915 4.27562 14.6667 4.6286 14.6667H11.3714C11.7244 14.6667 12.0162 14.3915 12.0369 14.0391L12.5883 4.66667H14V3.33333H7.118L5.78469 0H2.66667V1.33333ZM4.86604 6.68347L4.7474 4.66667H11.2526L11.0578 7.97833C9.52 7.902 8.9484 7.66127 8.24753 7.38093C7.51947 7.0898 6.6471 6.75693 4.86604 6.68347ZM4.94476 8.02173C6.48065 8.0982 7.0596 8.34187 7.76007 8.622C8.46673 8.90467 9.30373 9.225 10.9795 9.3094L10.7428 13.3333H5.25721L4.94476 8.02173Z" fill="currentColor"/>
    </svg>
  )
}
