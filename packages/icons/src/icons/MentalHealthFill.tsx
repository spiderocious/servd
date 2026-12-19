import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MentalHealthFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 1.33337C10.045 1.33337 12.284 3.35712 12.6225 5.97667L14.1228 8.33584C14.2216 8.49117 14.2017 8.72317 13.9729 8.82117L12.6667 9.38071V11.3334C12.6667 12.0698 12.0697 12.6667 11.3333 12.6667H10.0007L10 14.6667H4L4.00017 12.2041C4.00022 11.4168 3.70901 10.6725 3.17033 10.0008C2.43805 9.08757 2 7.92831 2 6.66671C2 3.72119 4.38781 1.33337 7.33333 1.33337ZM6.9798 5.17508C6.52417 4.71947 5.78547 4.71947 5.32987 5.17508C4.87425 5.63069 4.87425 6.36939 5.32987 6.82497L7.33333 8.82844L9.3368 6.82497C9.7924 6.36939 9.7924 5.63069 9.3368 5.17508C8.8812 4.71947 8.14247 4.71947 7.68687 5.17508L7.33333 5.52863L6.9798 5.17508Z" fill="currentColor"/>
    </svg>
  )
}
