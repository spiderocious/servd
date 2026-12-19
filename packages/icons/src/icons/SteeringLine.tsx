import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SteeringLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.5326 9.33392C13.9754 12.0778 11.7328 14.2096 8.9325 14.6018L8.93264 13.2519C10.9949 12.888 12.6484 11.339 13.1647 9.33352L14.5326 9.33392ZM2.83422 9.33352C3.34488 11.3172 4.96813 12.8542 6.9991 13.2396V14.5921C4.23024 14.1754 2.01909 12.0558 1.46629 9.33392L2.83422 9.33352ZM11.9994 7.33325V8.66658H9.99944C9.29657 8.66658 8.7207 9.21052 8.66977 9.90038L8.6661 9.99992V11.9999H7.33277V9.99992C7.33277 9.29698 6.7889 8.72112 6.09898 8.67025L5.99946 8.66658H3.99946V7.33325H11.9994ZM7.99944 1.33325C11.4564 1.33325 14.2987 3.96433 14.6332 7.33318L13.2916 7.33325C12.9635 4.70239 10.7192 2.66659 7.99944 2.66659C5.27971 2.66659 3.03544 4.70239 2.70739 7.33325L1.36572 7.33318C1.70024 3.96433 4.54259 1.33325 7.99944 1.33325Z" fill="currentColor"/>
    </svg>
  )
}
