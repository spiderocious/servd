import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function KnifeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.8956 0.938782L14.9164 12.9596C15.307 13.3501 15.307 13.9833 14.9164 14.3738C14.5259 14.7643 13.8927 14.7643 13.5022 14.3738L10.4381 11.3097L8.08103 13.6667L2.8956 8.48125C0.852096 6.43776 0.813536 3.14855 2.77992 1.05804L2.8956 0.938782ZM3.05641 2.98557L3.0221 3.0588C2.37627 4.48471 2.61198 6.20998 3.7206 7.41558L3.8384 7.53845L8.08063 11.781L9.96623 9.89538L3.05641 2.98557Z" fill="currentColor"/>
    </svg>
  )
}
