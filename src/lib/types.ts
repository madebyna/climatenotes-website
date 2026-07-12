export interface Post {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  cover_image_url: string | null
  published: boolean
  author_id: string | null
  created_at: string
  updated_at: string
}
