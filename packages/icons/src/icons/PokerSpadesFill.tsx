import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PokerSpadesFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.30103 10.5955C6.6719 11.057 5.87153 11.3333 5.00016 11.3333C2.97512 11.3333 1.3335 9.84089 1.3335 7.99996C1.3335 5.63458 3.6834 3.94061 5.76286 2.44159C6.6138 1.82817 7.41943 1.2474 8.00023 0.666626C8.58103 1.24739 9.38663 1.82815 10.2376 2.44155C12.317 3.94057 14.6668 5.63456 14.6668 7.99996C14.6668 9.84089 13.0252 11.3333 11.0002 11.3333C10.1288 11.3333 9.32843 11.057 8.6993 10.5955C8.88883 11.6926 9.37203 12.4753 9.89563 13.3235C9.97683 13.4551 10.0591 13.5884 10.1414 13.7246C10.3976 14.1488 10.0837 14.6666 9.58816 14.6666H6.41218C5.9166 14.6666 5.60276 14.1488 5.85896 13.7246C5.94122 13.5884 6.02346 13.4551 6.10473 13.3235C6.62832 12.4753 7.1115 11.6926 7.30103 10.5955Z" fill="currentColor"/>
    </svg>
  )
}
