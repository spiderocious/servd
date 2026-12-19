import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EyeCloseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.22829 12.5213L4.94039 12.1762L5.46537 10.217C4.67263 9.92502 3.94424 9.49995 3.30728 8.96902L1.87172 10.4045L0.928918 9.46175L2.36447 8.02622C1.57038 7.07362 1.01326 5.91652 0.783691 4.64554L2.09574 4.40698C2.60176 7.20848 5.05271 9.33348 7.99997 9.33348C10.9472 9.33348 13.3982 7.20848 13.9042 4.40698L15.2163 4.64554C14.9867 5.91652 14.4296 7.07362 13.6355 8.02622L15.071 9.46175L14.1282 10.4045L12.6927 8.96902C12.0557 9.49995 11.3273 9.92502 10.5346 10.217L11.0596 12.1762L9.7717 12.5213L9.2465 10.5613C8.84137 10.6307 8.4249 10.6668 7.99997 10.6668C7.5751 10.6668 7.15857 10.6307 6.7535 10.5613L6.22829 12.5213Z" fill="currentColor"/>
    </svg>
  )
}
