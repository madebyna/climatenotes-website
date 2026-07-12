import { useState, type FormEvent } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { createPost } from '../lib/posts'
import { LeafIcon } from '../components/icons'

export const Route = createFileRoute('/new')({
  head: () => ({
    meta: [
      { title: 'Plant a new note — ClimateNotes' },
      {
        name: 'description',
        content: 'Write a new field note for ClimateNotes, a tiny open climate journal.',
      },
    ],
  }),
  component: NewPostPage,
})

const inputClass =
  'w-full rounded-2xl border border-leaf-light bg-cream px-4 py-2.5 text-ink placeholder:text-bark-dark/40 focus:border-leaf focus:outline-none'

function NewPostPage() {
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [coverImageUrl, setCoverImageUrl] = useState('')
  const [content, setContent] = useState('')
  const [published, setPublished] = useState(true)

  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{ title?: string; content?: string }>({})

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)

    const errors: typeof fieldErrors = {}
    if (!title.trim()) errors.title = 'Give your note a title.'
    if (!content.trim()) errors.content = "Your note can't be empty."
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return

    setSubmitting(true)
    try {
      const post = await createPost({ title, excerpt, coverImageUrl, content, published })
      navigate({ to: '/$slug', params: { slug: post.slug } })
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not save this note. Try again.')
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10 sm:px-8 sm:py-14">
      <div className="flex items-center gap-2">
        <LeafIcon className="animate-leaf-spin h-6 w-6 origin-bottom text-leaf" />
        <h1 className="font-display text-3xl font-semibold text-leaf-dark sm:text-4xl">
          Plant a new note
        </h1>
      </div>
      <p className="mt-2 text-bark-dark/80">
        Jot down a small climate note. No account needed — once it's planted, anyone can read it.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
        <div>
          <label htmlFor="title" className="mb-1.5 block text-sm font-semibold text-bark-dark">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What did you notice today?"
            className={inputClass}
          />
          {fieldErrors.title && (
            <p className="mt-1.5 text-sm font-medium text-berry-dark">{fieldErrors.title}</p>
          )}
        </div>

        <div>
          <label htmlFor="excerpt" className="mb-1.5 block text-sm font-semibold text-bark-dark">
            Excerpt <span className="font-normal text-bark-dark/50">(optional)</span>
          </label>
          <input
            id="excerpt"
            type="text"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="A one-line teaser for the feed"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="coverImageUrl" className="mb-1.5 block text-sm font-semibold text-bark-dark">
            Cover image URL <span className="font-normal text-bark-dark/50">(optional)</span>
          </label>
          <input
            id="coverImageUrl"
            type="url"
            value={coverImageUrl}
            onChange={(e) => setCoverImageUrl(e.target.value)}
            placeholder="https://example.com/photo.jpg"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="content" className="mb-1.5 block text-sm font-semibold text-bark-dark">
            Content
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note here..."
            rows={10}
            className={`${inputClass} resize-y`}
          />
          {fieldErrors.content && (
            <p className="mt-1.5 text-sm font-medium text-berry-dark">{fieldErrors.content}</p>
          )}
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-leaf-light bg-leaf-light/15 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-bark-dark">
              {published ? 'Publish now' : 'Save as draft'}
            </p>
            <p className="text-xs text-bark-dark/60">
              {published
                ? 'This note will show up in the home feed right away.'
                : "This note will be saved, but won't appear on the home feed yet."}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={published}
            aria-label="Toggle publish status"
            onClick={() => setPublished((v) => !v)}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
              published ? 'bg-leaf' : 'bg-bark/30'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-cream shadow transition ${
                published ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {formError && (
          <p className="rounded-xl bg-berry-light/40 px-4 py-2.5 text-sm font-medium text-berry-dark">
            {formError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-berry px-6 py-2.5 font-semibold text-cream shadow-sm shadow-berry-dark/25 transition hover:bg-berry-dark active:scale-95 disabled:opacity-60"
        >
          {submitting ? 'Planting…' : '🌱 Plant this note'}
        </button>
      </form>
    </div>
  )
}
