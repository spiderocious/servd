import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RewindLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 7.11105L14.1485 3.01207C14.3016 2.90996 14.5086 2.95134 14.6107 3.10452C14.6472 3.15928 14.6667 3.22361 14.6667 3.28942V12.7104C14.6667 12.8945 14.5175 13.0437 14.3333 13.0437C14.2675 13.0437 14.2032 13.0243 14.1485 12.9878L8 8.88878V12.7104C8 12.8945 7.8508 13.0437 7.66667 13.0437C7.60087 13.0437 7.53653 13.0243 7.4818 12.9878L0.416047 8.27725C0.262871 8.17512 0.221479 7.96818 0.323597 7.81499C0.348009 7.77839 0.379429 7.74698 0.416047 7.72258L7.4818 3.01207C7.63493 2.90996 7.84193 2.95134 7.94407 3.10452C7.98053 3.15928 8 3.22361 8 3.28942V7.11105ZM6.66667 10.8419V5.15794L2.40372 7.99992L6.66667 10.8419ZM13.3333 10.8419V5.15794L9.0704 7.99992L13.3333 10.8419Z" fill="currentColor"/>
    </svg>
  )
}
