import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ImageUploadFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#imageuploadfill__clip0_6117_26603)">
      <path d="M16.0002 12.6667H14.0002V15.3333H12.6668V12.6667H10.6668L13.3335 10L16.0002 12.6667ZM14.0054 2C14.3705 2 14.6668 2.29655 14.6668 2.66211L14.6675 8.89453C14.2503 8.747 13.8012 8.66667 13.3335 8.66667V3.33333H2.66683L2.66748 12.6667L8.86216 6.47135C9.10203 6.23067 9.48016 6.21209 9.7417 6.41537L9.80423 6.47201L12.1682 8.8392C10.5274 9.33807 9.3335 10.8629 9.3335 12.6667C9.3335 13.1343 9.41383 13.5835 9.56136 14.0007L1.99496 14C1.62984 14 1.33358 13.7035 1.3335 13.3379V2.66211C1.33358 2.29642 1.63734 2 1.99496 2H14.0054ZM5.3335 4.66667C6.06988 4.66667 6.66683 5.26362 6.66683 6C6.66683 6.7364 6.06988 7.33333 5.3335 7.33333C4.59712 7.33333 4.00016 6.7364 4.00016 6C4.00016 5.26362 4.59712 4.66667 5.3335 4.66667Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="imageuploadfill__clip0_6117_26603">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
