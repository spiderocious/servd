import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatOffLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#chatoffline__clip0_6117_22734)">
      <path d="M1.87201 0.928955L15.0714 14.1283L14.1285 15.0711L11.7232 12.6663L4.30361 12.6667L1.33361 15V2.66669C1.33361 2.55382 1.36165 2.44751 1.41116 2.35433L0.929199 1.87177L1.87201 0.928955ZM2.66653 3.60896L2.66694 12.2569L3.84249 11.3334L10.3899 11.333L2.66653 3.60896ZM14.0003 2.00002C14.3684 2.00002 14.667 2.2985 14.667 2.66669V11.8567L13.3336 10.5234V3.33335L6.14227 3.33269L4.80961 2.00002H14.0003Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="chatoffline__clip0_6117_22734">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
