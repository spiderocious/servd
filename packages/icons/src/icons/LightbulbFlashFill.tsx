import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LightbulbFlashFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.29384 11.9999C5.09578 11.1515 4.20258 10.4571 3.8358 9.99939C3.10414 9.08639 2.6665 7.92759 2.6665 6.66659C2.6665 3.72107 5.05432 1.33325 7.99984 1.33325C10.9454 1.33325 13.3332 3.72107 13.3332 6.66659C13.3332 7.92825 12.895 9.08759 12.1627 10.0009C11.7961 10.4579 10.9037 11.1517 10.7058 11.9999H5.29384ZM10.6665 13.3333V13.9999C10.6665 14.7363 10.0696 15.3333 9.33317 15.3333H6.6665C5.93012 15.3333 5.33317 14.7363 5.33317 13.9999V13.3333H10.6665ZM8.6665 6.66979V3.99992L5.6665 8.00312H7.33317V10.6698L10.3332 6.66979H8.6665Z" fill="currentColor"/>
    </svg>
  )
}
