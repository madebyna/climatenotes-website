import type { SVGProps } from 'react'

/** A round, faintly-smiling sun. Used floating in the hero. */
export function SunIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" {...props}>
      <g stroke="var(--color-sun-dark)" strokeWidth="5" strokeLinecap="round">
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * Math.PI) / 6
          const x1 = 50 + Math.cos(angle) * 34
          const y1 = 50 + Math.sin(angle) * 34
          const x2 = 50 + Math.cos(angle) * 44
          const y2 = 50 + Math.sin(angle) * 44
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
        })}
      </g>
      <circle cx="50" cy="50" r="28" fill="var(--color-sun)" />
      <circle cx="41" cy="46" r="2.6" fill="var(--color-bark-dark)" />
      <circle cx="59" cy="46" r="2.6" fill="var(--color-bark-dark)" />
      <path
        d="M42 58c3 4 13 4 16 0"
        stroke="var(--color-bark-dark)"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}
