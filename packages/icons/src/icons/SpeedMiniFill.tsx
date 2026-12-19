import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SpeedMiniFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.19206 11.6289C3.13582 11.6686 3.06868 11.6899 2.99984 11.6899C2.81574 11.6899 2.6665 11.5407 2.6665 11.3566V4.64317C2.6665 4.57434 2.68782 4.50719 2.72752 4.45095C2.83368 4.30055 3.04166 4.26469 3.19206 4.37085L7.94737 7.72752C7.97844 7.74945 8.00557 7.77659 8.0275 7.80765C8.13364 7.95805 8.09777 8.16605 7.94737 8.27219L3.19206 11.6289ZM8.6665 4.64317C8.6665 4.57434 8.68784 4.50719 8.7275 4.45095C8.8337 4.30055 9.04164 4.26469 9.19204 4.37085L13.9474 7.72752C13.9784 7.74945 14.0056 7.77659 14.0275 7.80765C14.1336 7.95805 14.0978 8.16605 13.9474 8.27219L9.19204 11.6289C9.13584 11.6686 9.0687 11.6899 8.99984 11.6899C8.81577 11.6899 8.6665 11.5407 8.6665 11.3566V4.64317Z" fill="currentColor"/>
    </svg>
  )
}
