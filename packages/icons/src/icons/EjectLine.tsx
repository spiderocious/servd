import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EjectLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.15786 8.66667H10.8418L7.99984 4.40372L5.15786 8.66667ZM8.27717 2.41604L12.9877 9.4818C13.0898 9.63493 13.0484 9.84193 12.8952 9.94406C12.8405 9.98053 12.7762 10 12.7103 10H3.28934C3.10525 10 2.95601 9.8508 2.95601 9.66667C2.95601 9.60086 2.97549 9.53653 3.01199 9.4818L7.7225 2.41604C7.82464 2.26287 8.03157 2.22148 8.18477 2.3236C8.22137 2.348 8.25277 2.37942 8.27717 2.41604ZM3.33317 11.3333H12.6665C13.0347 11.3333 13.3332 11.6318 13.3332 12C13.3332 12.3682 13.0347 12.6667 12.6665 12.6667H3.33317C2.96498 12.6667 2.6665 12.3682 2.6665 12C2.6665 11.6318 2.96498 11.3333 3.33317 11.3333Z" fill="currentColor"/>
    </svg>
  )
}
