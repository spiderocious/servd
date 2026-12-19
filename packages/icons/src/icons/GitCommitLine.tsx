import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GitCommitLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.5827 8.66659C10.2866 9.81672 9.24253 10.6666 8 10.6666C6.75747 10.6666 5.71337 9.81672 5.41735 8.66659H2V7.33325H5.41735C5.71337 6.1831 6.75747 5.33325 8 5.33325C9.24253 5.33325 10.2866 6.1831 10.5827 7.33325H14V8.66659H10.5827ZM8 9.33325C8.7364 9.33325 9.33333 8.73632 9.33333 7.99992C9.33333 7.26352 8.7364 6.66659 8 6.66659C7.2636 6.66659 6.66667 7.26352 6.66667 7.99992C6.66667 8.73632 7.2636 9.33325 8 9.33325Z" fill="currentColor"/>
    </svg>
  )
}
