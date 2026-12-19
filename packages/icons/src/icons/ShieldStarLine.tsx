import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShieldStarLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 3.0694V9.19244C3.33333 10.084 3.77893 10.9166 4.5208 11.4112L8 13.7307L11.4792 11.4112C12.2211 10.9166 12.6667 10.084 12.6667 9.19244V3.0694L8 2.03236L3.33333 3.0694ZM2.52205 1.88382L8 0.666504L13.4779 1.88382C13.783 1.95161 14 2.22215 14 2.53462V9.19244C14 10.5298 13.3316 11.7788 12.2188 12.5206L8 15.3332L3.7812 12.5206C2.66841 11.7788 2 10.5298 2 9.19244V2.53462C2 2.22215 2.21702 1.95161 2.52205 1.88382ZM8 8.99984L6.04071 10.0299L6.41491 7.84817L4.82981 6.30312L7.02033 5.98481L8 3.99984L8.97967 5.98481L11.1702 6.30312L9.58507 7.84817L9.95927 10.0299L8 8.99984Z" fill="currentColor"/>
    </svg>
  )
}
