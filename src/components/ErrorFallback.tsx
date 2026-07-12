import { Link } from '@tanstack/react-router'

export function ErrorFallback({ error }: { error: unknown }) {
  const message = error instanceof Error ? error.message : 'An unexpected error occurred.'

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-6 py-24 text-center">
      <h1 className="font-display text-2xl font-semibold text-berry-dark">Something wilted</h1>
      <p className="mt-3 text-bark-dark/80">{message}</p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-leaf px-5 py-2.5 font-semibold text-cream transition hover:bg-leaf-dark"
      >
        ← Back to the garden
      </Link>
    </div>
  )
}
