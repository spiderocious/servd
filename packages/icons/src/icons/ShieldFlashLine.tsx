import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShieldFlashLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.52205 1.88382L8 0.666504L13.4779 1.88382C13.783 1.95161 14 2.22215 14 2.53462V9.19244C14 10.5298 13.3316 11.7788 12.2188 12.5206L8 15.3332L3.7812 12.5206C2.66841 11.7788 2 10.5298 2 9.19244V2.53462C2 2.22215 2.21702 1.95161 2.52205 1.88382ZM3.33333 3.0694V9.19244C3.33333 10.084 3.77893 10.9166 4.5208 11.4112L8 13.7307L11.4792 11.4112C12.2211 10.9166 12.6667 10.084 12.6667 9.19244V3.0694L8 2.03236L3.33333 3.0694ZM8.66667 6.6665H10.6667L7.33333 11.3332V7.99984H5.33333L8.66667 3.33317V6.6665Z" fill="currentColor"/>
    </svg>
  )
}
