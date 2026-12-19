import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UserMultipleGroup({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#usermultiplegroup__clip0_6117_27938)">
      <path d="M6.16672 10.4429C2.90746 10.4429 1.27783 11.8397 1.27783 11.8397V14.1095H11.0556V11.8397C11.0556 11.8397 9.42596 10.4429 6.16672 10.4429Z" strokeWidth="1.33333" stroke="currentColor"/>
      <path d="M3.72266 6.166C3.72266 6.48693 3.78587 6.80472 3.90868 7.10122C4.0315 7.39772 4.21151 7.66712 4.43844 7.89405C4.66537 8.12098 4.93478 8.30099 5.23128 8.42381C5.52777 8.54662 5.84556 8.60983 6.16649 8.60983C6.48742 8.60983 6.8052 8.54662 7.1017 8.42381C7.3982 8.30099 7.66761 8.12098 7.89454 7.89405C8.12147 7.66712 8.30148 7.39772 8.4243 7.10122C8.54711 6.80472 8.61032 6.48693 8.61032 6.166C8.61032 5.51786 8.35285 4.89626 7.89454 4.43795C7.43623 3.97964 6.81463 3.72217 6.16649 3.72217C5.51834 3.72217 4.89675 3.97964 4.43844 4.43795C3.98013 4.89626 3.72266 5.51786 3.72266 6.166Z" strokeWidth="1.33333" stroke="currentColor"/>
      <path d="M9.8335 8.60986C13.0927 8.60986 14.7224 10.0067 14.7224 10.0067V12.2765H12.5835" strokeWidth="1.33333" stroke="currentColor"/>
      <path d="M9.83333 6.77654C11.1831 6.77654 12.2773 5.68235 12.2773 4.3326C12.2773 2.98286 11.1831 1.88867 9.83333 1.88867C9.10318 1.88867 8.44782 2.20886 8 2.7165" strokeWidth="1.33333" stroke="currentColor"/>
      </g>
      <defs>
      <clipPath id="usermultiplegroup__clip0_6117_27938">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
