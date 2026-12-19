import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CursorAiLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.6997 0.902534C7.88537 0.796014 8.11437 0.795981 8.29997 0.902534L14.0806 4.22025C14.2366 4.30981 14.3332 4.47577 14.3332 4.65515V11.3459L14.3292 11.4123C14.3086 11.5653 14.2176 11.7018 14.0812 11.7801L8.29997 15.0985L8.22837 15.1331C8.0577 15.2029 7.86204 15.1917 7.6997 15.0985L1.91911 11.7801C1.78265 11.7019 1.69171 11.5653 1.67106 11.4123L1.6665 11.3459V4.65515C1.6665 4.47577 1.76309 4.30981 1.91911 4.22025L7.6997 0.902534ZM2.99984 5.13691V10.8629L7.99984 13.7327V8.20333C7.99984 8.07773 7.9323 7.96113 7.82277 7.89799L3.0057 5.13301L2.99984 5.13691ZM8.90217 13.2144L12.9998 10.8629V6.15905L8.90217 13.2144ZM3.90739 4.61608H12.0923L7.99917 2.26712L3.90739 4.61608Z" fill="currentColor"/>
    </svg>
  )
}
