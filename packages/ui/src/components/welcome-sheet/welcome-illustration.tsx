/**
 * The animated welcome illustration (Figma 2099:1837): a blue soup bowl with three steam wisps, a chili,
 * a leaf, two seeds and two sparkles on a soft glow. Paths are the exported Figma SVGs verbatim; the
 * motion is the Figma timeline — one 4s loop (bowl bobbing, steam rising in staggered puffs, chili/leaf
 * swaying, seeds drifting, sparkles twinkling) — as CSS keyframes. Honours `prefers-reduced-motion`.
 * Positions are offsets from the centre of the 217px-high artboard.
 */
const KEYFRAMES = `
@keyframes wl-glow{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes wl-shadow{0%,100%{opacity:1;transform:scaleX(1)}50%{opacity:.7;transform:scaleX(.88)}}
@keyframes wl-bowl{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes wl-steam{0%{opacity:0;transform:translateY(8px)}30%{opacity:.85;transform:translateY(-2px)}95%{opacity:0;transform:translateY(-18px)}100%{opacity:0;transform:translateY(8px)}}
@keyframes wl-chili{0%,100%{transform:translateY(0) rotate(6deg)}50%{transform:translateY(-10px) rotate(-10deg)}}
@keyframes wl-leaf{0%,100%{transform:translateY(-8px) rotate(-8deg)}50%{transform:translateY(4px) rotate(12deg)}}
@keyframes wl-seed1{0%,100%{transform:translate(0,0)}37.5%{transform:translate(-3px,-12px)}50%{transform:translate(-6px,-6px)}75%{transform:translate(-3px,4px)}}
@keyframes wl-seed2{0%,100%{transform:translateY(-6px)}50%{transform:translateY(6px)}}
@keyframes wl-spark1{0%{opacity:.2;transform:rotate(0)}25%{opacity:1}50%{opacity:.2}75%{opacity:1}100%{opacity:.2;transform:rotate(90deg)}}
@keyframes wl-spark2{0%,50%,100%{opacity:1}25%,75%{opacity:.2}}
.wl-a{animation-duration:4s;animation-iteration-count:infinite;animation-timing-function:ease-in-out}
@media (prefers-reduced-motion:reduce){.wl-a{animation:none!important}.wl-steam{opacity:.5!important}}
`

/** A layer centred on the artboard, nudged by (x, y); `anim` runs on the inner element. */
function Layer({ x, y, w, h, anim, delay, children }: { x: number; y: number; w: number; h: number; anim: string; delay?: string; children: React.ReactNode }) {
  return (
    <span className="absolute left-1/2 top-1/2" style={{ width: w, height: h, transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}>
      <span
        className={anim.startsWith('wl-steam') ? 'wl-a wl-steam block size-full' : 'wl-a block size-full'}
        style={{ animationName: anim.replace('wl-steam-x', 'wl-steam'), ...(delay ? { animationDelay: delay } : {}), ...(anim.startsWith('wl-steam') ? { animationDuration: '2s', animationTimingFunction: 'ease-out', opacity: 0 } : {}) }}
      >
        {children}
      </span>
    </span>
  )
}

const steamPath = <path d="M11 60.0001C1 48.0001 21 40.0001 11 28.0001C1 16.0001 21 10.0001 11 2.00007" fill="none" stroke="#1E3A8A" strokeWidth="4" strokeLinecap="round" />

export function WelcomeIllustration() {
  return (
    <div className="relative h-[217px] w-full shrink-0 overflow-hidden bg-badge-bg" aria-hidden="true">
      <style>{KEYFRAMES}</style>
      <Layer x={0} y={10} w={220} h={220} anim="wl-glow">
        <svg viewBox="0 0 316 316" className="absolute max-w-none" style={{ inset: '-21.82%', width: '143.64%', height: '143.64%' }} fill="none">
          <defs>
            <filter id="wl-blur" x="0" y="0" width="316" height="316" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation="24" />
            </filter>
          </defs>
          <circle cx="158" cy="158" r="110" fill="white" filter="url(#wl-blur)" />
        </svg>
      </Layer>
      <Layer x={0} y={75.5} w={176} h={16} anim="wl-shadow">
        <svg viewBox="0 0 188 28" className="absolute max-w-none" style={{ inset: '-37.5% -3.41%', width: '106.82%', height: '175%' }} fill="none">
          <defs>
            <filter id="wl-sblur" x="0" y="0" width="188" height="28" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          <ellipse cx="94" cy="14" rx="88" ry="8" fill="black" fillOpacity="0.35" filter="url(#wl-sblur)" />
        </svg>
      </Layer>
      <Layer x={0} y={23.5} w={200} h={104} anim="wl-bowl">
        <svg viewBox="0 0 200 104" className="size-full" fill="none">
          <path d="M6 26C6 74 46 102 100 102C154 102 194 74 194 26H6Z" fill="#1E3A8A" />
          <path d="M30 60C60 74 140 74 170 60" stroke="white" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
          <path d="M100 46C151.915 46 194 37.0457 194 26C194 14.9543 151.915 6 100 6C48.0852 6 6 14.9543 6 26C6 37.0457 48.0852 46 100 46Z" fill="#1E3A8A" />
          <path d="M100 41C145.287 41 182 34.732 182 27C182 19.268 145.287 13 100 13C54.7127 13 18 19.268 18 27C18 34.732 54.7127 41 100 41Z" fill="#C2410C" />
          <path d="M100 32C138.66 32 170 28.4183 170 24C170 19.5817 138.66 16 100 16C61.3401 16 30 19.5817 30 24C30 28.4183 61.3401 32 100 32Z" fill="#EA580C" fillOpacity="0.55" />
          <path d="M71 18H61C58.2386 18 56 20.2386 56 23V25C56 27.7614 58.2386 30 61 30H71C73.7614 30 76 27.7614 76 25V23C76 20.2386 73.7614 18 71 18Z" fill="#7C2D12" />
          <path d="M127 22H115C112.239 22 110 24.2386 110 27V28C110 30.7614 112.239 33 115 33H127C129.761 33 132 30.7614 132 28V27C132 24.2386 129.761 22 127 22Z" fill="#7C2D12" />
          <path d="M98 14H90C87.7909 14 86 15.7909 86 18V20C86 22.2091 87.7909 24 90 24H98C100.209 24 102 22.2091 102 20V18C102 15.7909 100.209 14 98 14Z" fill="#92400E" />
          <path d="M140 23C141.657 23 143 21.6569 143 20C143 18.3431 141.657 17 140 17C138.343 17 137 18.3431 137 20C137 21.6569 138.343 23 140 23Z" fill="#22C55E" />
          <path d="M72 34.5C73.3807 34.5 74.5 33.3807 74.5 32C74.5 30.6193 73.3807 29.5 72 29.5C70.6193 29.5 69.5 30.6193 69.5 32C69.5 33.3807 70.6193 34.5 72 34.5Z" fill="#22C55E" />
          <path d="M124 36.5C125.381 36.5 126.5 35.3807 126.5 34C126.5 32.6193 125.381 31.5 124 31.5C122.619 31.5 121.5 32.6193 121.5 34C121.5 35.3807 122.619 36.5 124 36.5Z" fill="#FACC15" />
          <path d="M98 33C99.1046 33 100 32.1046 100 31C100 29.8954 99.1046 29 98 29C96.8954 29 96 29.8954 96 31C96 32.1046 96.8954 33 98 33Z" fill="#FACC15" />
          <path d="M150 32.5C151.381 32.5 152.5 31.3807 152.5 30C152.5 28.6193 151.381 27.5 150 27.5C148.619 27.5 147.5 28.6193 147.5 30C147.5 31.3807 148.619 32.5 150 32.5Z" fill="#7C2D12" />
        </svg>
      </Layer>
      {[
        { x: -35, delay: '0s' },
        { x: 0, delay: '0.66s', y: -68.5 },
        { x: 35, delay: '1.33s' },
      ].map((s) => (
        <Layer key={s.x} x={s.x} y={s.y ?? -54.5} w={22} h={64} anim="wl-steam" delay={s.delay}>
          <svg viewBox="0 0 22 64" className="size-full" fill="none">
            {steamPath}
          </svg>
        </Layer>
      ))}
      <Layer x={-130} y={-35.5} w={46} h={22} anim="wl-chili">
        <svg viewBox="0 0 46 22" className="size-full" fill="none">
          <path d="M8 9C18 4 34 6 44 18C30 18 16 18 8 13V9Z" fill="#DC2626" />
          <path d="M8 11C5 10 3 8 2 4" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <path d="M14 9C22 8 30 9 36 13" stroke="white" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </Layer>
      <Layer x={130} y={-45.5} w={34} h={22} anim="wl-leaf">
        <svg viewBox="0 0 34 22" className="size-full" fill="none">
          <path d="M2 20C4 6 18 0 32 2C30 16 18 22 2 20Z" fill="#16A34A" />
          <path d="M4 18C12 12 20 8 28 5" stroke="#BBF7D0" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </Layer>
      <Layer x={-103} y={27.5} w={8} h={8} anim="wl-seed1">
        <svg viewBox="0 0 8 8" className="size-full"><circle cx="4" cy="4" r="4" fill="#FACC15" /></svg>
      </Layer>
      <Layer x={100} y={22.5} w={6} h={6} anim="wl-seed2">
        <svg viewBox="0 0 8 8" className="size-full"><circle cx="4" cy="4" r="4" fill="#FACC15" /></svg>
      </Layer>
      <Layer x={-112} y={-66.5} w={16} h={16} anim="wl-spark1">
        <svg viewBox="0 0 16 16" className="size-full"><path d="M8 0C8.8 5 11 7.2 16 8C11 8.8 8.8 11 8 16C7.2 11 5 8.8 0 8C5 7.2 7.2 5 8 0Z" fill="#1E3A8A" /></svg>
      </Layer>
      <Layer x={113.5} y={-7} w={11} h={11} anim="wl-spark2">
        <svg viewBox="0 0 11 11" className="size-full"><path d="M5.5 0C6.05 3.4375 7.5625 4.95 11 5.5C7.5625 6.05 6.05 7.5625 5.5 11C4.95 7.5625 3.4375 6.05 0 5.5C3.4375 4.95 4.95 3.4375 5.5 0Z" fill="#1F1D1A" /></svg>
      </Layer>
    </div>
  )
}
