import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PulseAiLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.1421 5.4187L12.9777 5.79582C12.8574 6.07191 12.4756 6.07191 12.3552 5.79582L12.1909 5.4187C11.8979 4.74627 11.3702 4.2109 10.7116 3.91801L10.2052 3.69277C9.93137 3.57098 9.93137 3.1725 10.2052 3.05071L10.6833 2.83805C11.3588 2.53763 11.896 1.98245 12.1839 1.28718L12.3527 0.879646C12.4704 0.595619 12.8626 0.595619 12.9802 0.879646L13.149 1.28718C13.437 1.98245 13.9742 2.53763 14.6497 2.83805L15.1278 3.05071C15.4016 3.1725 15.4016 3.57098 15.1278 3.69277L14.6214 3.91801C13.9628 4.2109 13.4351 4.74627 13.1421 5.4187ZM9.99984 14.359L5.99984 5.0257L4.43944 8.66663H0.666504V7.33329H3.56024L5.99984 1.64091L9.99984 10.9742L11.5602 7.33329H15.3332V8.66663H12.4394L9.99984 14.359Z" fill="currentColor"/>
    </svg>
  )
}
