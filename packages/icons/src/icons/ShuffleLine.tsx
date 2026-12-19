import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShuffleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0002 11.9221V10.6666L15.3335 12.6666L12.0002 14.6666V13.2729C9.94843 12.9798 8.1677 11.6389 7.33543 9.69678L7.3335 9.69232L7.33156 9.69678C6.38612 11.9029 4.21688 13.3333 1.81672 13.3333H1.3335V11.9999H1.81672C3.68352 11.9999 5.37069 10.8874 6.10606 9.17152L6.60818 7.99992L6.10606 6.82832C5.37069 5.11244 3.68352 3.99992 1.81672 3.99992H1.3335V2.66659H1.81672C4.21688 2.66659 6.38612 4.09697 7.33156 6.30307L7.3335 6.30752L7.33543 6.30307C8.1677 4.36099 9.94843 3.02007 12.0002 2.72693V1.33325L15.3335 3.33325L12.0002 5.33325V4.07781C10.4846 4.35834 9.18263 5.37772 8.56096 6.82832L8.05883 7.99992L8.56096 9.17152C9.18263 10.6221 10.4846 11.6415 12.0002 11.9221Z" fill="currentColor"/>
    </svg>
  )
}
