import { Link } from '@tanstack/react-router'
import { LeafIcon } from './icons'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-leaf-light/60 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 sm:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2 rounded-full py-1 pr-2"
          aria-label="ClimateNotes home"
        >
          <LeafIcon className="animate-leaf-spin h-6 w-6 shrink-0 origin-bottom text-leaf" />
          <span className="font-display text-xl font-semibold tracking-tight text-leaf-dark sm:text-2xl">
            climate<span className="text-berry">notes</span>
          </span>
        </Link>

        <Link
          to="/new"
          className="inline-flex items-center gap-1.5 rounded-full bg-leaf px-4 py-2 text-sm font-semibold text-cream shadow-sm shadow-leaf-dark/20 transition hover:bg-leaf-dark active:scale-95 sm:text-base"
        >
          <span aria-hidden="true">+</span> New note
        </Link>
      </div>
    </header>
  )
}
