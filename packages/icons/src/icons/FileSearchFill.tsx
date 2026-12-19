import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileSearchFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 1.33337L14 4.66671V14.0055C14 14.3707 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457C2 1.62941 2.29663 1.33337 2.66227 1.33337H10.6667ZM9.01933 9.63097L10.493 11.1046L11.4358 10.1618L9.96213 8.68817C10.5661 7.66557 10.4288 6.32638 9.55013 5.44775C8.50873 4.40636 6.82033 4.40636 5.77893 5.44775C4.73753 6.48915 4.73753 8.17757 5.77893 9.21897C6.65755 10.0976 7.99673 10.235 9.01933 9.63097ZM8.60733 8.27617C8.08667 8.79691 7.24247 8.79691 6.72173 8.27617C6.20104 7.75551 6.20104 6.91124 6.72173 6.39057C7.24247 5.86987 8.08667 5.86987 8.60733 6.39057C9.12807 6.91124 9.12807 7.75551 8.60733 8.27617Z" fill="currentColor"/>
    </svg>
  )
}
