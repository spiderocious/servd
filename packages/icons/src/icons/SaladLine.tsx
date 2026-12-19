import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SaladLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.8667 8H14.1334C14.1334 11.3873 11.3873 14.1333 8.00003 14.1333C4.61268 14.1333 1.8667 11.3873 1.8667 8Z" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M6.77344 7.99996H12.9068C12.9068 6.30628 11.5338 4.93329 9.8401 4.93329C8.14645 4.93329 6.77344 6.30628 6.77344 7.99996Z" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M3.83448 4.15836L4.78809 1.86664L6.64559 3.32173L8.61337 2.73609L8.30977 5.3418C7.39142 5.87161 6.77337 6.86359 6.77337 7.99997H4.17338L1.8667 4.744L3.83448 4.15836Z" strokeWidth="1.28" stroke="currentColor"/>
    </svg>
  )
}
