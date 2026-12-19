import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShieldCheckFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 0.666748L13.4779 1.88407C13.783 1.95185 14 2.22239 14 2.53486V9.19268C14 10.5301 13.3316 11.779 12.2188 12.5209L8 15.3334L3.7812 12.5209C2.66841 11.779 2 10.5301 2 9.19268V2.53486C2 2.22239 2.21702 1.95185 2.52205 1.88407L8 0.666748ZM10.9683 5.4813L7.66793 8.78068L5.78281 6.89548L4.83999 7.83835L7.6684 10.6667L11.9111 6.42411L10.9683 5.4813Z" fill="currentColor"/>
    </svg>
  )
}
