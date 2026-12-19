import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SupabaseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#supabasefill__clip0_6117_25909)">
      <path d="M2.05602 10.1667C0.947123 10.1667 0.322811 8.89187 1.0027 8.0158L6.80676 0.537545C7.19616 0.0358106 8.0001 0.311177 8.0001 0.946293V5.83333H13.9441C15.053 5.83333 15.6773 7.10813 14.9974 7.98413L9.19336 15.4625C8.80396 15.9642 8.0001 15.6888 8.0001 15.0537V10.1667H2.05602Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="supabasefill__clip0_6117_25909">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
