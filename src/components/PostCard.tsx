import { Link } from '@tanstack/react-router'
import { LeafIcon } from './icons'
import type { Post } from '../lib/types'

const TINTS = [
  'from-leaf-light/60 via-cream to-cream',
  'from-sky-light via-cream to-cream',
  'from-berry-light/70 via-cream to-cream',
  'from-sun-light/70 via-cream to-cream',
]

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso))
}

export function PostCard({ post, index }: { post: Post; index: number }) {
  const tint = TINTS[index % TINTS.length]

  return (
    <Link
      to="/$slug"
      params={{ slug: post.slug }}
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-bark/10 bg-gradient-to-b ${tint} shadow-sm transition hover:-translate-y-1 hover:shadow-lg`}
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-leaf-light/40">
        {post.cover_image_url ? (
          <img
            src={post.cover_image_url}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <LeafIcon className="h-12 w-12 text-leaf/50" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs font-semibold tracking-wide text-bark-dark/60 uppercase">
          {formatDate(post.created_at)}
        </p>
        <h3 className="font-display text-xl leading-snug font-semibold text-leaf-dark">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="line-clamp-3 flex-1 text-sm text-bark-dark/80">{post.excerpt}</p>
        )}
        <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-berry transition group-hover:gap-2">
          Read <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  )
}
