import { createFileRoute } from '@tanstack/react-router'
import { fetchPublishedPosts } from '../lib/posts'
import { Hero } from '../components/Hero'
import { PostCard } from '../components/PostCard'
import { EmptyState } from '../components/EmptyState'

export const Route = createFileRoute('/')({
  loader: () => fetchPublishedPosts(),
  component: HomePage,
})

function HomePage() {
  const posts = Route.useLoaderData()

  return (
    <div>
      <Hero />

      <section className="mx-auto max-w-5xl px-6 py-12 sm:px-8 sm:py-16">
        {posts.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <PostCard key={post.id} post={post} index={index} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
