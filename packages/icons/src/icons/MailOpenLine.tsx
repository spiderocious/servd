import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailOpenLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.49538 4.56945L7.65983 0.872286C7.87096 0.745653 8.13476 0.7457 8.34583 0.872406L14.505 4.56944C14.6054 4.62969 14.6668 4.73817 14.6668 4.85524V13.3332C14.6668 13.7014 14.3684 13.9999 14.0002 13.9999H2.00016C1.63198 13.9999 1.3335 13.7014 1.3335 13.3332V4.85532C1.3335 4.73821 1.39495 4.62969 1.49538 4.56945ZM2.66683 5.42163V12.6666H13.3335V5.42131L8.00263 2.22147L2.66683 5.42163ZM8.03996 9.13209L11.5706 6.15677L12.4298 7.17635L8.0495 10.8677L3.57617 7.18102L4.42416 6.15209L8.03996 9.13209Z" fill="currentColor"/>
    </svg>
  )
}
