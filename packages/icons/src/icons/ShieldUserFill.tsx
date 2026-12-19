import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShieldUserFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.52205 1.88382L8 0.666504L13.4779 1.88382C13.783 1.95161 14 2.22215 14 2.53462V9.19244C14 10.5298 13.3316 11.7788 12.2188 12.5206L8 15.3332L3.7812 12.5206C2.66841 11.7788 2 10.5298 2 9.19244V2.53462C2 2.22215 2.21702 1.95161 2.52205 1.88382ZM8 7.33317C8.92047 7.33317 9.66667 6.58698 9.66667 5.6665C9.66667 4.74603 8.92047 3.99984 8 3.99984C7.07953 3.99984 6.33333 4.74603 6.33333 5.6665C6.33333 6.58698 7.07953 7.33317 8 7.33317ZM5.01831 10.6665H10.9817C10.8159 9.1665 9.5442 7.99984 8 7.99984C6.45581 7.99984 5.18413 9.1665 5.01831 10.6665Z" fill="currentColor"/>
    </svg>
  )
}
