import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShieldKeyholeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 0.666504L13.4779 1.88382C13.783 1.95161 14 2.22215 14 2.53462V9.19244C14 10.5298 13.3316 11.7788 12.2188 12.5206L8 15.3332L3.7812 12.5206C2.66841 11.7788 2 10.5298 2 9.19244V2.53462C2 2.22215 2.21702 1.95161 2.52205 1.88382L8 0.666504ZM8 2.03236L3.33333 3.0694V9.19244C3.33333 10.084 3.77893 10.9166 4.5208 11.4112L8 13.7307L11.4792 11.4112C12.2211 10.9166 12.6667 10.084 12.6667 9.19244V3.0694L8 2.03236ZM8 4.6665C8.7364 4.6665 9.33333 5.26346 9.33333 5.99984C9.33333 6.49306 9.06553 6.9237 8.6674 7.15437L8.66667 9.99984H7.33333L7.33327 7.15477C6.9348 6.92424 6.66667 6.49334 6.66667 5.99984C6.66667 5.26346 7.2636 4.6665 8 4.6665Z" fill="currentColor"/>
    </svg>
  )
}
