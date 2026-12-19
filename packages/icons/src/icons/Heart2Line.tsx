import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Heart2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.4952 3.17157C15.0037 4.68315 15.0555 7.09133 13.6526 8.662L8.00009 14.3233L2.34775 8.662C0.944862 7.09133 0.997302 4.67934 2.50507 3.17157C4.01454 1.6621 6.43029 1.61125 8.00083 3.01902C9.56683 1.61333 11.9868 1.66 13.4952 3.17157ZM3.44788 4.11438C2.45471 5.10754 2.40486 6.6982 3.32011 7.7488L8.00009 12.4362L12.6802 7.7488C13.5958 6.6978 13.5462 5.11017 12.5515 4.1134C11.56 3.11986 9.96403 3.07204 8.91636 3.98917L6.11454 6.79127L5.17174 5.84843L7.05483 3.964L7.0003 3.91801C5.95046 3.07465 4.41564 3.14662 3.44788 4.11438Z" fill="currentColor"/>
    </svg>
  )
}
