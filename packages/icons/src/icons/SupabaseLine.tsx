import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SupabaseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#supabaseline__clip0_6117_25911)">
      <path d="M7.33297 1.73222V9.31293H2.59992C2.15354 9.31293 1.88692 8.78973 2.17086 8.42173L7.33297 1.73222ZM8.6663 5.35374V1.55531C8.6663 0.347676 7.13544 -0.194289 6.3878 0.774567L1.11528 7.6072C0.16396 8.84 1.03162 10.6463 2.59992 10.6463H7.33297V14.4447C7.33297 15.6523 8.86384 16.1943 9.6115 15.2255L14.884 8.3928C15.8353 7.16 14.9676 5.35374 13.3994 5.35374H8.6663ZM8.6663 6.68707H13.3994C13.8457 6.68707 14.1124 7.21033 13.8284 7.57827L8.6663 14.2678V6.68707Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="supabaseline__clip0_6117_25911">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
