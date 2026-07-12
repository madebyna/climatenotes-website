import type { SVGProps } from 'react'

/** A tidy round-canopy tree, like a lollipop maple. */
export function RoundTree(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 160" fill="none" aria-hidden="true" {...props}>
      <rect x="53" y="108" width="14" height="46" rx="6" fill="var(--color-bark)" />
      <ellipse cx="60" cy="150" rx="22" ry="6" fill="var(--color-bark-dark)" opacity="0.18" />
      <circle cx="60" cy="66" r="48" fill="var(--color-leaf)" />
      <circle cx="40" cy="54" r="15" fill="var(--color-leaf-light)" opacity="0.55" />
      <circle cx="78" cy="82" r="18" fill="var(--color-leaf-dark)" opacity="0.35" />
    </svg>
  )
}
