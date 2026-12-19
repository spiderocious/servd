import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CoinDiagonalFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#coindiagonalfill__clip0_6117_25102)">
      <path d="M8.8891 8.99246C11.6886 6.19295 12.7202 2.68561 11.1932 1.15859C9.66623 -0.368418 6.15885 0.663155 3.35933 3.46267C0.559808 6.26219 -0.471765 9.76953 1.05524 11.2965C2.58226 12.8236 6.0896 11.792 8.8891 8.99246ZM12.9428 4.9746C12.9281 5.02449 12.9129 5.07446 12.8972 5.12451L15.4705 7.69786C15.6958 7.00333 15.8186 6.32908 15.8102 5.72719C15.8015 5.10282 15.6476 4.43425 15.175 3.96167L13.0776 1.86417C13.3458 2.86241 13.2387 3.9686 12.9428 4.9746ZM10.2927 9.45313C11.1555 8.50766 11.8553 7.48873 12.3554 6.46837L14.9231 9.03606C14.4344 10.031 13.7469 11.0643 12.87 12.0305L10.2927 9.45313ZM6.36514 12.4587C7.3855 11.9586 8.40443 11.2588 9.3499 10.3959L11.9272 12.9733C10.961 13.8501 9.9277 14.5376 8.93276 15.0263L6.36514 12.4587ZM4.87124 13.0461C4.92118 13.0315 4.9712 13.0163 5.0213 13.0005L7.5945 15.5737C6.90003 15.7989 6.22591 15.9217 5.6241 15.9133C4.99972 15.9046 4.33116 15.7507 3.85858 15.2781L1.76154 13.1811C2.75959 13.4491 3.86548 13.3419 4.87124 13.0461Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="coindiagonalfill__clip0_6117_25102">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
