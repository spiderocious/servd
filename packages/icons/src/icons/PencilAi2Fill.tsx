import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PencilAi2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.3529 10.213C12.4705 9.92904 12.8628 9.92904 12.9805 10.213L13.1491 10.6206C13.4371 11.3158 13.9743 11.8709 14.6497 12.1713L15.1276 12.3842C15.4015 12.506 15.4015 12.9044 15.1276 13.0262L14.6217 13.2514C13.9633 13.5443 13.4356 14.0797 13.1426 14.752L12.9779 15.129C12.8575 15.4051 12.4757 15.4051 12.3555 15.129L12.1907 14.752C11.8977 14.0797 11.3701 13.5443 10.7116 13.2514L10.2051 13.0262C9.9316 12.9042 9.9316 12.5061 10.2051 12.3842L10.6836 12.1713C11.359 11.8709 11.8963 11.3158 12.1843 10.6206L12.3529 10.213ZM11.4284 7.3979L4.82813 13.9975H2V11.1694L8.5996 4.56977L11.4284 7.3979ZM10.9564 2.21235C11.2167 1.952 11.6394 1.952 11.8997 2.21235L13.7851 4.09842C14.0454 4.35878 14.0455 4.78082 13.7851 5.04113L12.3711 6.45519L9.54233 3.62706L10.9564 2.21235Z" fill="currentColor"/>
    </svg>
  )
}
