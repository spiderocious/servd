import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CoinDiagonalLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#coindiagonalline__clip0_6117_25099)">
      <path d="M5.95446 11.3723C7.017 10.917 8.13285 10.1598 9.14616 9.14651C10.1597 8.13294 10.917 7.01678 11.3722 5.954M9.14616 9.14651L11.855 11.8551M11.3722 5.954C12.0541 4.36208 12.058 2.88994 11.2299 2.06181C9.84892 0.680833 6.67698 1.61376 4.14519 4.14555C1.61339 6.67735 0.68047 9.84927 2.06145 11.2302C2.88971 12.0585 4.36222 12.0544 5.95446 11.3723M11.3722 5.954L11.3627 5.94445M11.3722 5.954L14.0941 8.67584M5.95446 11.3723L5.95125 11.369M5.95446 11.3723L8.66684 14.0846M2.12779 11.2963L5.18705 14.3555C6.10771 15.2762 9.32323 14.3869 11.855 11.8551C14.3868 9.32327 15.2762 6.10778 14.3555 5.18713L11.2963 2.12787" strokeWidth="1.28" stroke="currentColor"/>
      </g>
      <defs>
      <clipPath id="coindiagonalline__clip0_6117_25099">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
