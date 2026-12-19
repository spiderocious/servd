import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileCloudFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.99787 1.33337L14 5.33337L14.0008 8.17377C13.3667 7.64817 12.5535 7.33337 11.6667 7.33337L11.5192 7.33631C9.856 7.40204 8.4776 8.57571 8.10153 10.1396L8.09067 10.1887L8.0712 10.2016C7.21487 10.7756 6.66667 11.7504 6.66667 12.8334C6.66667 13.5154 6.8828 14.1488 7.2514 14.6671L2.66227 14.6667C2.32275 14.6667 2.04273 14.4114 2.00446 14.0826L2 14.0055V1.99457C2 1.66246 2.25793 1.37701 2.59022 1.33793L2.66814 1.33337H9.99787ZM11.6667 8.66671C12.9553 8.66671 14 9.71137 14 11L13.999 11.0689C14.7687 11.2857 15.3333 11.9936 15.3333 12.8334C15.3333 13.8084 14.5722 14.6056 13.6117 14.6634L13.5 14.6667H9.83333L9.72167 14.6634C8.76113 14.6056 8 13.8084 8 12.8334C8 11.9934 8.56493 11.2853 9.3356 11.0684L9.33333 11C9.33333 9.71137 10.378 8.66671 11.6667 8.66671Z" fill="currentColor"/>
    </svg>
  )
}
