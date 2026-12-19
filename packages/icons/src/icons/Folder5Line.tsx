import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Folder5Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.05782 6H13.9421C14.3103 6 14.6088 6.29848 14.6088 6.66667C14.6088 6.68513 14.608 6.7036 14.6064 6.722L14.0509 13.3887C14.0221 13.7342 13.7332 14 13.3865 14H2.61337C2.26665 14 1.97781 13.7342 1.94901 13.3887L1.39345 6.722C1.36288 6.35511 1.63554 6.03288 2.00245 6.0023C2.02087 6.00077 2.03934 6 2.05782 6ZM3.2268 12.6667H12.7731L13.2176 7.33333H2.78235L3.2268 12.6667ZM8.94277 3.33333H13.3333C13.7015 3.33333 14 3.63181 14 4V4.66667H1.99995V2.66667C1.99995 2.29848 2.29843 2 2.66662 2H7.60944L8.94277 3.33333Z" fill="currentColor"/>
    </svg>
  )
}
