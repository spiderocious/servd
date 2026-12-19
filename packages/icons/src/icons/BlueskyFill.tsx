import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BlueskyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 7.59231C7.3963 6.41786 5.75238 4.22953 4.2235 3.15064C2.75905 2.11675 2.20072 2.29564 1.83461 2.46175C1.41072 2.65231 1.3335 3.30341 1.3335 3.68563C1.3335 4.06897 1.5435 6.82451 1.68016 7.28511C2.13294 8.80511 3.74294 9.31844 5.22628 9.15397C3.05294 9.47617 1.12238 10.2678 3.65405 13.0862C6.43905 15.9695 7.4707 12.4678 8.00016 10.6928C8.52963 12.4678 9.13903 15.8434 12.2963 13.0862C14.6668 10.6928 12.9474 9.47617 10.774 9.15397C12.2574 9.31897 13.8674 8.80511 14.3202 7.28511C14.4568 6.82511 14.6668 4.06841 14.6668 3.68619C14.6668 3.30286 14.5896 2.6523 14.1657 2.46064C13.7996 2.29508 13.2413 2.11619 11.7768 3.14953C10.248 4.23008 8.60403 6.41841 8.00016 7.59231Z" fill="currentColor"/>
    </svg>
  )
}
