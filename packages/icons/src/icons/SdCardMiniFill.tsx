import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SdCardMiniFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.6665 1.33337H12.6665C13.0347 1.33337 13.3332 1.63185 13.3332 2.00004V14C13.3332 14.3682 13.0347 14.6667 12.6665 14.6667H3.33317C2.96498 14.6667 2.6665 14.3682 2.6665 14V8.27977C2.6665 8.10331 2.73646 7.93404 2.86103 7.80904L3.90257 6.76431C3.96486 6.70177 3.99984 6.61717 3.99984 6.52894V2.00004C3.99984 1.63185 4.29832 1.33337 4.6665 1.33337ZM9.99984 2.66671V5.33337H11.3332V2.66671H9.99984ZM7.99984 2.66671V5.33337H9.33317V2.66671H7.99984ZM5.99984 2.66671V5.33337H7.33317V2.66671H5.99984Z" fill="currentColor"/>
    </svg>
  )
}
