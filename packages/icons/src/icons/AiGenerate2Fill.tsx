import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AiGenerate2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0002 2C13.4729 2 14.6668 3.19391 14.6668 4.66667V11.3333C14.6668 12.8061 13.4729 14 12.0002 14H4.00016C2.5274 14 1.3335 12.8061 1.3335 11.3333V4.66667C1.3335 3.19391 2.5274 2 4.00016 2H12.0002ZM8.3921 4.93294C8.24503 4.57804 7.7553 4.57805 7.60823 4.93294L7.39663 5.44206C7.0367 6.31105 6.36531 7.0054 5.521 7.38087L4.92334 7.64647C4.58126 7.7988 4.58118 8.297 4.92334 8.4492L5.5568 8.73047C6.37986 9.09653 7.03956 9.76573 7.40576 10.6061L7.61083 11.0775C7.76123 11.4225 8.2391 11.4225 8.3895 11.0775L8.59456 10.6061C8.96076 9.76573 9.6205 9.09653 10.4435 8.73047L11.077 8.4492C11.4192 8.297 11.4191 7.7988 11.077 7.64647L10.4794 7.38087C9.63496 7.0054 8.96296 6.31105 8.60303 5.44206L8.3921 4.93294Z" fill="currentColor"/>
    </svg>
  )
}
