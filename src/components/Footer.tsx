import { LeafIcon } from './icons'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-leaf-light/60 bg-cream-deep/60">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-5 py-8 text-center text-sm text-bark-dark/80 sm:px-8">
        <div className="flex items-center gap-1.5 font-display text-base text-leaf-dark">
          <LeafIcon className="h-4 w-4 text-leaf" />
          climatenotes
        </div>
        <p>A tiny, growing patch of climate notes — tended by anyone who stops by.</p>
      </div>
    </footer>
  )
}
