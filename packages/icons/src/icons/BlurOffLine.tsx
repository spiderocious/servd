import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BlurOffLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#bluroffline__clip0_6117_22943)">
      <path d="M12.1026 13.043C9.7505 15.2494 6.05457 15.2041 3.75763 12.9071C1.46069 10.6102 1.41539 6.91425 3.62176 4.56212L0.929199 1.86955L1.87201 0.926745L15.0714 14.1261L14.1285 15.0689L12.1026 13.043ZM4.56521 5.50556C2.87917 7.33632 2.92425 10.1881 4.70044 11.9643C6.47663 13.7405 9.32843 13.7856 11.1592 12.0995L4.56521 5.50556ZM13.6098 10.7979L12.5439 9.73192C12.8994 8.21239 12.4848 6.5493 11.3001 5.36465L8.0003 2.06482L6.43851 3.62658L5.4957 2.68377L8.0003 0.179199L12.2429 4.42184C13.9668 6.14568 14.4224 8.65745 13.6098 10.7979Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="bluroffline__clip0_6117_22943">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
