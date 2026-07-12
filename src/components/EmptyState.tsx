import { Link } from '@tanstack/react-router'
import { RoundTree } from './icons'

export function EmptyState() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-3xl border border-dashed border-leaf-light bg-leaf-light/15 px-8 py-14 text-center">
      <RoundTree className="animate-sway tree-sway h-20 w-20 text-leaf" />
      <h2 className="mt-5 font-display text-2xl font-semibold text-leaf-dark">
        The garden is empty, for now
      </h2>
      <p className="mt-2 text-bark-dark/80">
        No notes have been planted yet. Be the first to write one down.
      </p>
      <Link
        to="/new"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-berry px-5 py-2.5 font-semibold text-cream transition hover:bg-berry-dark active:scale-95"
      >
        🌱 Plant the first note
      </Link>
    </div>
  )
}
