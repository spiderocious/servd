import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VolumeMuteLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.6665 4.81371L4.40172 6.66673H1.99984V9.3334H4.40172L6.6665 11.1864V4.81371ZM3.92576 10.6667H1.33317C0.964984 10.6667 0.666504 10.3683 0.666504 10.0001V6.00005C0.666504 5.63185 0.964984 5.33338 1.33317 5.33338H3.92576L7.45544 2.44547C7.5979 2.3289 7.8079 2.3499 7.9245 2.49238C7.97324 2.55193 7.99984 2.62651 7.99984 2.70346V13.2966C7.99984 13.4807 7.85057 13.6299 7.6665 13.6299C7.58957 13.6299 7.51497 13.6033 7.45544 13.5546L3.92576 10.6667ZM13.6093 8.00007L15.9663 10.3571L15.0235 11.2999L12.6665 8.94287L10.3095 11.2999L9.3667 10.3571L11.7237 8.00007L9.3667 5.64303L10.3095 4.70021L12.6665 7.05727L15.0235 4.70021L15.9663 5.64303L13.6093 8.00007Z" fill="currentColor"/>
    </svg>
  )
}
