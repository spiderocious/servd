import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HeartAddLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6669 9.33338V11.3334H14.6669V12.6667H12.6662L12.6669 14.6667H11.3336L11.3329 12.6667H9.33356V11.3334H11.3336V9.33338H12.6669ZM13.4952 3.1717C15.0035 4.68306 15.0554 7.09078 13.6532 8.66144L12.7068 7.71611C13.5936 6.70004 13.5469 5.10671 12.5515 4.11352C11.5498 3.11407 9.93856 3.07146 8.89149 4.01138L8.00143 4.81028L7.11089 4.012C6.06081 3.07077 4.4502 3.11218 3.44788 4.11451C2.45471 5.10766 2.40486 6.69831 3.32011 7.74891L8.94149 13.3794L8.00009 14.3234L2.34775 8.66211C0.944862 7.09144 0.997302 4.67946 2.50507 3.1717C4.01454 1.66222 6.43029 1.61137 8.00083 3.01914C9.56683 1.61346 11.9868 1.66012 13.4952 3.1717Z" fill="currentColor"/>
    </svg>
  )
}
