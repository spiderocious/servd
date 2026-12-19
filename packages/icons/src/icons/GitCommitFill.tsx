import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GitCommitFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.5827 8.66659C10.2866 9.81672 9.24253 10.6666 8 10.6666C6.75747 10.6666 5.71337 9.81672 5.41735 8.66659H2V7.33325H5.41735C5.71337 6.1831 6.75747 5.33325 8 5.33325C9.24253 5.33325 10.2866 6.1831 10.5827 7.33325H14V8.66659H10.5827Z" fill="currentColor"/>
    </svg>
  )
}
