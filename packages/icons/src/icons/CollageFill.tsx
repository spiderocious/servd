import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CollageFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.45911 8.84272L8.38084 14.0706L2.66666 14.071C2.29847 14.071 2 13.7726 2 13.4044L1.99951 9.80592L7.45911 8.84272ZM13.3333 2.07104C13.7015 2.07104 14 2.36952 14 2.7377V13.4044C14 13.7726 13.7015 14.071 13.3333 14.071L9.73484 14.0706L7.61884 2.07056L13.3333 2.07104ZM6.26484 2.07056L7.22757 7.52958L1.99951 8.45192L2 2.7377C2 2.36952 2.29847 2.07104 2.66666 2.07104L6.26484 2.07056Z" fill="currentColor"/>
    </svg>
  )
}
