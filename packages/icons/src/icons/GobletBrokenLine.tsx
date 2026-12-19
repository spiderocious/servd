import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GobletBrokenLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.9115 1.33331L12.6595 6.57225C12.8609 7.98171 12.3122 9.19298 11.4062 10.0312C10.6697 10.7127 9.69396 11.1547 8.6667 11.2897V13.3333H12V14.6666H4.00001V13.3333H7.33336V11.2897C6.3061 11.1548 5.3303 10.7126 4.59376 10.0312C3.68785 9.19298 3.1385 7.98171 3.33985 6.57225L4.08855 1.33331H11.9115ZM9.38476 2.66665L9.0443 3.25584L10.7767 4.25584L8.94336 7.43165L7.78843 6.76498L8.9551 4.74412L7.2233 3.74412L7.8457 2.66665H5.2448L4.65951 6.76105C4.5276 7.68485 4.87428 8.47365 5.49936 9.05205C6.13578 9.64091 7.0551 9.99998 8.00003 9.99998C8.94483 9.99991 9.8643 9.64091 10.5006 9.05205C11.1256 8.47365 11.4718 7.68478 11.3398 6.76105L10.7552 2.66665H9.38476Z" fill="currentColor"/>
    </svg>
  )
}
