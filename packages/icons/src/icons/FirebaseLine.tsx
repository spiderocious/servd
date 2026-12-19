import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FirebaseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.14848 5.80463L4.60736 8.69427L5.33335 4.21728L6.14848 5.80463ZM6.9121 4.37285L5.12974 0.901946C4.98276 0.615729 4.55568 0.683259 4.50418 1.00086L2.6665 12.3332L3.83196 13.0617L7.29317 15.225C7.7255 15.4952 8.27417 15.4952 8.7065 15.225L13.3332 12.3333L12.0948 3.97399C12.055 3.7058 11.7288 3.5947 11.5336 3.78289L9.7105 5.54088L8.29397 2.88481C8.16844 2.64951 7.83124 2.64951 7.7057 2.88481L6.9121 4.37285ZM8.71264 6.50315L5.77762 9.33333L7.99984 5.16667L8.71264 6.50315ZM4.8213 12.1077L11.0606 6.09133L11.8863 11.6653L7.99984 14.0943L4.8213 12.1077Z" fill="currentColor"/>
    </svg>
  )
}
