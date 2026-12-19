import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ProductHuntFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00067 14.6666C4.31875 14.6666 1.33398 11.6818 1.33398 7.99992C1.33398 4.31802 4.31875 1.33325 8.00067 1.33325C11.6825 1.33325 14.6673 4.31802 14.6673 7.99992C14.6673 11.6818 11.6825 14.6666 8.00067 14.6666ZM8.88967 7.99992H7.00067V5.99992H8.88967C9.44193 5.99992 9.88967 6.44763 9.88967 6.99992C9.88967 7.55219 9.44193 7.99992 8.88967 7.99992ZM8.88967 4.66658H5.66732V11.3333H7.00067V9.33325H8.88967C10.1783 9.33325 11.223 8.28858 11.223 6.99992C11.223 5.71125 10.1783 4.66658 8.88967 4.66658Z" fill="currentColor"/>
    </svg>
  )
}
