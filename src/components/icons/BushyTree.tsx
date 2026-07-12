import type { SVGProps } from 'react'

/** A wide, huggable berry bush — the odd one out in the tree row. */
export function BushyTree(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 140 150" fill="none" aria-hidden="true" {...props}>
      <rect x="63" y="118" width="12" height="24" rx="5" fill="var(--color-bark)" />
      <ellipse cx="70" cy="142" rx="30" ry="6" fill="var(--color-bark-dark)" opacity="0.18" />
      <circle cx="42" cy="90" r="30" fill="var(--color-leaf)" />
      <circle cx="70" cy="72" r="38" fill="var(--color-leaf)" />
      <circle cx="100" cy="92" r="28" fill="var(--color-leaf)" />
      <circle cx="60" cy="62" r="14" fill="var(--color-leaf-light)" opacity="0.5" />
      <circle cx="34" cy="82" r="4.5" fill="var(--color-berry)" />
      <circle cx="88" cy="58" r="4.5" fill="var(--color-berry)" />
      <circle cx="104" cy="98" r="4.5" fill="var(--color-berry)" />
      <circle cx="66" cy="98" r="4.5" fill="var(--color-sun)" />
    </svg>
  )
}
