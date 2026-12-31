/**
 * The two-guests illustration shown in the Customers empty state (Figma 6327:117912).
 * Self-contained 56×56 SVG: a soft blue rounded-square backdrop, a brand-blue guest and an
 * orange second guest. Inlined (not an asset import) so it needs no Vite asset plumbing; the two
 * fills are the design's exact literals (the backdrop tint `#e8edfb` and accent `#ff5a1f` are not
 * in the token set), the strokes use the brand token value.
 */
export function CustomersEmptyIcon() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M40 0H16C7.16344 0 0 7.16344 0 16V40C0 48.8366 7.16344 56 16 56H40C48.8366 56 56 48.8366 56 40V16C56 7.16344 48.8366 0 40 0Z"
        fill="#e8edfb"
      />
      <path
        d="M30 23C30 26.3137 27.3137 29 24 29C20.6863 29 18 26.3137 18 23C18 19.6863 20.6863 17 24 17C27.3137 17 30 19.6863 30 23Z"
        stroke="#1e3a8a"
        strokeWidth="2.2"
      />
      <path
        d="M13 39C14.6 34 18.8 31 24 31C29.2 31 33.4 34 35 39"
        stroke="#1e3a8a"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M41.5 21C41.5 23.4853 39.4853 25.5 37 25.5C34.5147 25.5 32.5 23.4853 32.5 21C32.5 18.5147 34.5147 16.5 37 16.5C39.4853 16.5 41.5 18.5147 41.5 21Z"
        stroke="#ff5a1f"
        strokeWidth="2"
      />
      <path
        d="M36 29.5C40 29.9 42.6 32.4 43.6 36"
        stroke="#ff5a1f"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
