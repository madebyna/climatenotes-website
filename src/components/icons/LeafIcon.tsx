import type { SVGProps } from 'react'

/** A single leaf, used as the header mark and small decorative accents. */
export function LeafIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 26C3 15 10 5 25 5c1.2 9.5-3.7 18.6-13.4 20.8A13 13 0 0 1 6 26Z"
        fill="var(--color-leaf)"
      />
      <path
        d="M6 26C10.5 18.5 16.5 12.5 24 8"
        stroke="var(--color-leaf-dark)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}
