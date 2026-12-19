import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CameraOffLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#cameraoffline__clip0_6117_26457)">
      <path d="M13.0574 14H2.00027C1.63208 14 1.33361 13.7015 1.33361 13.3333V4.00002C1.33361 3.63183 1.63208 3.33336 2.00027 3.33336H2.39079L0.929199 1.87177L1.87201 0.928955L15.0714 14.1283L14.1285 15.0711L13.0574 14ZM3.72413 4.66669H2.66694V12.6667H11.7241L10.2704 11.2129C9.64603 11.7059 8.8575 12 8.0003 12C5.97523 12 4.33361 10.3584 4.33361 8.33334C4.33361 7.47614 4.62777 6.6876 5.12067 6.06324L3.72413 4.66669ZM6.07385 7.0164C5.81712 7.3912 5.66694 7.84474 5.66694 8.33334C5.66694 9.622 6.71163 10.6667 8.0003 10.6667C8.4889 10.6667 8.94243 10.5165 9.31723 10.2598L6.07385 7.0164ZM14.667 11.8572L13.3336 10.5239V4.66669H10.7813L9.44797 3.33336H6.55255L6.34781 3.5381L5.40501 2.59529L6.00027 2.00002H10.0003L11.3336 3.33336H14.0003C14.3684 3.33336 14.667 3.63183 14.667 4.00002V11.8572ZM7.50903 4.69932C7.6697 4.6778 7.8337 4.66669 8.0003 4.66669C10.0253 4.66669 11.667 6.30832 11.667 8.33334C11.667 8.49994 11.6558 8.66394 11.6343 8.8246L10.0757 7.266C9.8531 6.834 9.49963 6.48052 9.06763 6.25791L7.50903 4.69932Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="cameraoffline__clip0_6117_26457">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
