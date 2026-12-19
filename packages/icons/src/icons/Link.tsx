import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Link({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.2427 10.357L11.2999 9.4142L12.2427 8.4714C13.5444 7.16966 13.5444 5.0591 12.2427 3.75736C10.941 2.4556 8.83036 2.4556 7.52863 3.75736L6.58582 4.70016L5.64302 3.75736L6.58582 2.81454C8.4083 0.992096 11.363 0.992096 13.1855 2.81454C15.008 4.63699 15.008 7.59173 13.1855 9.4142L12.2427 10.357ZM10.357 12.2427L9.41423 13.1855C7.59183 15.0079 4.63704 15.0079 2.81459 13.1855C0.992142 11.363 0.992142 8.4082 2.81459 6.58578L3.7574 5.64297L4.70021 6.58578L3.7574 7.5286C2.45565 8.83033 2.45565 10.9409 3.7574 12.2427C5.05914 13.5444 7.1697 13.5444 8.47143 12.2427L9.41423 11.2998L10.357 12.2427ZM9.88563 5.17157L10.8285 6.11438L6.11442 10.8284L5.17161 9.8856L9.88563 5.17157Z" fill="currentColor"/>
    </svg>
  )
}
