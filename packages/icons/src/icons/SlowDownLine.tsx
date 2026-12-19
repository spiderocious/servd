import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SlowDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 8.66667C2.66683 10.1394 3.26378 11.4727 4.22893 12.4379L3.28612 13.3807C2.07969 12.1743 1.3335 10.5076 1.3335 8.66667C1.3335 4.98477 4.31826 2 8.00016 2C11.682 2 14.6668 4.98477 14.6668 8.66667C14.6668 10.5076 13.9206 12.1743 12.7142 13.3807L11.7714 12.4379C12.7366 11.4727 13.3335 10.1394 13.3335 8.66667C13.3335 5.72115 10.9457 3.33333 8.00016 3.33333C5.05464 3.33333 2.66683 5.72115 2.66683 8.66667ZM5.80485 5.52865L8.80483 8.52867L7.86203 9.47147L4.86204 6.47145L5.80485 5.52865Z" fill="currentColor"/>
    </svg>
  )
}
