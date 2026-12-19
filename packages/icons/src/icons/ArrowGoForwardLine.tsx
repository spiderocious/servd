import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowGoForwardLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.1144 4.66621H7.33333C5.12419 4.66621 3.33333 6.45707 3.33333 8.66624C3.33333 10.8754 5.12419 12.6662 7.33333 12.6662H13.3333V13.9996H7.33333C4.38781 13.9996 2 11.6117 2 8.66624C2 5.72069 4.38781 3.33287 7.33333 3.33287H12.1144L10.424 1.64252L11.3669 0.699707L14.6667 3.99954L11.3669 7.29937L10.424 6.35657L12.1144 4.66621Z" fill="currentColor"/>
    </svg>
  )
}
