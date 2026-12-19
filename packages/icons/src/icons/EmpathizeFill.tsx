import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EmpathizeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.2429 7.31943C13.2843 8.36083 13.2843 10.0492 12.2429 11.0906L8.47167 14.8619C8.21133 15.1222 7.7892 15.1222 7.52887 14.8619L3.75761 11.0906C2.71621 10.0492 2.71621 8.36083 3.75761 7.31943C4.79901 6.27802 6.48745 6.27802 7.52887 7.31943L7.9998 7.79036L8.47167 7.31943C9.51307 6.27802 11.2015 6.27802 12.2429 7.31943ZM8.00027 0.666626C9.473 0.666626 10.6669 1.86053 10.6669 3.33329C10.6669 4.80605 9.473 5.99996 8.00027 5.99996C6.52749 5.99996 5.33359 4.80605 5.33359 3.33329C5.33359 1.86053 6.52749 0.666626 8.00027 0.666626Z" fill="currentColor"/>
    </svg>
  )
}
