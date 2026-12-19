import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SpaceShipFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.91992 12.0327C2.8201 8.03713 4.71684 4.419 7.33534 1.45305C7.407 1.37185 7.49767 1.27161 7.60734 1.15234C7.80674 0.935513 8.14414 0.921353 8.36094 1.12073C8.37194 1.13082 8.38247 1.14137 8.39254 1.15234C8.50354 1.27305 8.59527 1.37443 8.66767 1.45647C11.2845 4.42178 13.1802 8.03867 14.08 12.0327C12.6524 12.3336 11.1865 12.5307 9.6906 12.6157L8.29814 15.4007C8.2158 15.5653 8.01554 15.6321 7.85087 15.5497C7.7864 15.5175 7.73407 15.4651 7.7018 15.4007L6.30934 12.6157C4.81346 12.5307 3.34756 12.3336 1.91992 12.0327ZM7.99994 9.99693C9.10454 9.99693 9.99994 9.10153 9.99994 7.99693C9.99994 6.8924 9.10454 5.99694 7.99994 5.99694C6.8954 5.99694 5.99996 6.8924 5.99996 7.99693C5.99996 9.10153 6.8954 9.99693 7.99994 9.99693Z" fill="currentColor"/>
    </svg>
  )
}
