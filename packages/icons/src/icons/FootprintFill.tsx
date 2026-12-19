import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FootprintFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 12H6.3335V12.8333C6.3335 13.8458 5.51268 14.6667 4.50016 14.6667C3.48764 14.6667 2.66683 13.8458 2.66683 12.8333V12ZM5.3335 4.08037C6.66683 4.08037 7.3335 5.99996 7.3335 7.33332C7.3335 7.99999 7.00016 8.66665 6.66683 9.66665L6.3335 10.6667H2.66683C2.66683 9.99999 2.3335 8.99999 2.3335 7.33332C2.3335 5.66663 3.66538 4.08037 5.3335 4.08037ZM13.3695 9.39885L13.2248 10.2195C13.049 11.2167 12.098 11.8825 11.1009 11.7067C10.1038 11.5309 9.43796 10.5799 9.61383 9.58279L9.7585 8.76212L13.3695 9.39885ZM12.1186 1.13651C13.7613 1.42617 14.7975 3.21961 14.5081 4.86096C14.2187 6.50231 13.7168 7.42925 13.601 8.08579L9.99003 7.44905L9.83543 6.40637C9.68076 5.36368 9.4683 4.64925 9.58403 3.99272C9.81556 2.67964 10.8054 0.904981 12.1186 1.13651Z" fill="currentColor"/>
    </svg>
  )
}
