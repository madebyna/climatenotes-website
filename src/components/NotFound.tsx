import { Link } from '@tanstack/react-router'
import { BushyTree } from './icons'

export function NotFound({ message }: { message?: string }) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-6 py-24 text-center">
      <BushyTree className="animate-sway tree-sway h-24 w-24 text-leaf" />
      <h1 className="mt-6 font-display text-3xl font-semibold text-leaf-dark">
        Nothing growing here
      </h1>
      <p className="mt-3 text-bark-dark/80">
        {message ?? "This patch of the garden is empty — the page you're looking for doesn't exist."}
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-leaf px-5 py-2.5 font-semibold text-cream transition hover:bg-leaf-dark"
      >
        ← Back to the garden
      </Link>
    </div>
  )
}
