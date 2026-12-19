import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PencilRuler2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.75724 8.47136L4.9762 9.69029L5.919 8.74749L4.70006 7.52856L5.64286 6.58575L6.86184 7.80469L7.80464 6.86189L6.58567 5.64295L7.5285 4.70013L8.74744 5.91909L9.69024 4.97628L8.4713 3.75733L10.3569 1.87171C10.6172 1.61136 11.0394 1.61136 11.2997 1.87171L14.1282 4.70013C14.3885 4.96049 14.3885 5.38259 14.1282 5.64295L5.64286 14.1282C5.38251 14.3886 4.9604 14.3886 4.70006 14.1282L1.87162 11.2998C1.61128 11.0394 1.61128 10.6174 1.87162 10.357L3.75724 8.47136ZM9.4141 12.2423L12.2425 9.41383L13.9996 11.171V13.9999H11.1717L9.4141 12.2423ZM3.75715 6.58533L1.87153 4.69971C1.61118 4.43937 1.61118 4.01725 1.87153 3.75691L3.75715 1.87129C4.0175 1.61094 4.43961 1.61094 4.69996 1.87129L6.58558 3.75691L3.75715 6.58533Z" fill="currentColor"/>
    </svg>
  )
}
