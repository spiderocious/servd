import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Cash2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.24023 7.08001C5.24023 7.48668 5.40178 7.87668 5.68934 8.16424C5.97689 8.4518 6.3669 8.61334 6.77357 8.61334C7.18023 8.61334 7.57024 8.4518 7.8578 8.16424C8.14535 7.87668 8.3069 7.48668 8.3069 7.08001C8.3069 6.67334 8.14535 6.28334 7.8578 5.99578C7.57024 5.70822 7.18023 5.54668 6.77357 5.54668C6.3669 5.54668 5.97689 5.70822 5.68934 5.99578C5.40178 6.28334 5.24023 6.67334 5.24023 7.08001Z" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M1.25342 11.0667V3.09334H12.2934V11.0667H1.25342Z" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M3.70654 13.5201H14.7465V5.54668" strokeWidth="1.28" stroke="currentColor"/>
    </svg>
  )
}
