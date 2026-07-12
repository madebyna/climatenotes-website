import type { SVGProps } from 'react'

/** A layered conifer, for a bit of height variety in the tree row. */
export function PineTree(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 170" fill="none" aria-hidden="true" {...props}>
      <rect x="54" y="130" width="12" height="30" rx="5" fill="var(--color-bark)" />
      <ellipse cx="60" cy="160" rx="20" ry="5.5" fill="var(--color-bark-dark)" opacity="0.18" />
      <path d="M60 8 L94 66 H26 Z" fill="var(--color-leaf)" />
      <path d="M60 40 L100 100 H20 Z" fill="var(--color-leaf)" />
      <path d="M60 74 L106 138 H14 Z" fill="var(--color-leaf-dark)" />
      <path d="M60 8 L60 138" stroke="var(--color-leaf-dark)" strokeOpacity="0.25" strokeWidth="2" />
    </svg>
  )
}
