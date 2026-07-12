import { useState } from 'react'
import { createFileRoute, notFound, useNavigate, Link } from '@tanstack/react-router'
import { fetchPostBySlug, deletePost } from '../lib/posts'
import { NotFound } from '../components/NotFound'

export const Route = createFileRoute('/$slug')({
  loader: async ({ params }) => {
    const post = await fetchPostBySlug(params.slug)
    if (!post) throw notFound()
    return post
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    const description =
      loaderData.excerpt ??
      (loaderData.content.length > 160
        ? `${loaderData.content.slice(0, 157)}...`
        : loaderData.content)
    return {
      meta: [
        { title: `${loaderData.title} — ClimateNotes` },
        { name: 'description', content: description },
        { property: 'og:title', content: loaderData.title },
        { property: 'og:description', content: description },
        ...(loaderData.cover_image_url
          ? [{ property: 'og:image', content: loaderData.cover_image_url }]
          : []),
      ],
    }
  },
  notFoundComponent: () => (
    <NotFound message="This note couldn't be found — it may have wilted, or never existed." />
  ),
  component: PostPage,
})

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso))
}

function PostPage() {
  const post = Route.useLoaderData()
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleDelete() {
    setDeleting(true)
    setError(null)
    try {
      await deletePost(post.id)
      navigate({ to: '/' })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete this note.')
      setDeleting(false)
      setConfirming(false)
    }
  }

  return (
    <article className="mx-auto max-w-2xl px-6 py-10 sm:px-8 sm:py-14">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-dark transition hover:text-leaf"
      >
        ← Back to the garden
      </Link>

      {!post.published && (
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sun-light px-3 py-1 text-xs font-semibold tracking-wide text-bark-dark uppercase">
          🌱 Draft — not on the home feed
        </p>
      )}

      {post.cover_image_url && (
        <img
          src={post.cover_image_url}
          alt=""
          className="mt-6 aspect-[16/9] w-full rounded-3xl object-cover shadow-sm"
        />
      )}

      <h1 className="mt-6 font-display text-3xl leading-tight font-semibold text-leaf-dark sm:text-4xl">
        {post.title}
      </h1>
      <p className="mt-2 text-sm font-semibold tracking-wide text-bark-dark/60 uppercase">
        {formatDate(post.created_at)}
      </p>

      <div className="mt-8 max-w-prose space-y-5 text-base leading-relaxed whitespace-pre-wrap text-ink sm:text-lg">
        {post.content}
      </div>

      <div className="mt-12 border-t border-leaf-light/60 pt-6">
        {error && <p className="mb-3 text-sm font-medium text-berry-dark">{error}</p>}

        {!confirming ? (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="rounded-full border border-berry/40 px-4 py-2 text-sm font-semibold text-berry-dark transition hover:bg-berry-light/40"
          >
            Delete this note
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-berry-light/30 px-4 py-3">
            <span className="text-sm font-medium text-berry-dark">Really delete this note?</span>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-full bg-berry px-4 py-1.5 text-sm font-semibold text-cream transition hover:bg-berry-dark disabled:opacity-60"
            >
              {deleting ? 'Deleting…' : 'Yes, delete it'}
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              disabled={deleting}
              className="rounded-full px-4 py-1.5 text-sm font-semibold text-bark-dark transition hover:bg-cream-deep"
            >
              Keep it
            </button>
          </div>
        )}
      </div>
    </article>
  )
}
