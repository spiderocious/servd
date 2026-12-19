import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HeartAddFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6669 9.33327V11.3333H14.6669V12.6666H12.6662L12.6669 14.6666H11.3336L11.3329 12.6666H9.33356V11.3333H11.3336V9.33327H12.6669ZM13.4952 3.17157C14.9357 4.61502 15.0478 6.87607 13.8334 8.44467C13.2842 8.1602 12.6609 8 12.0002 8C9.79103 8 8.00016 9.79087 8.00016 12C8.00016 12.6726 8.16616 13.3064 8.45943 13.8627L8.00009 14.3233L2.34775 8.662C0.944862 7.09133 0.997302 4.67934 2.50507 3.17157C4.01454 1.6621 6.43029 1.61125 8.00083 3.01902C9.56683 1.61333 11.9868 1.66 13.4952 3.17157Z" fill="currentColor"/>
    </svg>
  )
}
