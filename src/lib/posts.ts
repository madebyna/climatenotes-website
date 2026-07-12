import { supabase } from './supabase'
import { generateSlug } from './slug'
import type { Post } from './types'

/** All published posts, newest first — used for the home feed. */
export async function fetchPublishedPosts(): Promise<Post[]> {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data ?? []
}

/** A single post by slug, published or not — used for the detail page. */
export async function fetchPostBySlug(slug: string): Promise<Post | null> {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .maybeSingle()

  if (error) throw new Error(error.message)
  return data
}

export interface NewPostInput {
  title: string
  excerpt: string
  content: string
  coverImageUrl: string
  published: boolean
}

export async function createPost(input: NewPostInput): Promise<Post> {
  const slug = generateSlug(input.title)

  const { data, error } = await supabase
    .from('posts')
    .insert({
      title: input.title.trim(),
      slug,
      excerpt: input.excerpt.trim() || null,
      content: input.content,
      cover_image_url: input.coverImageUrl.trim() || null,
      published: input.published,
    })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function deletePost(id: string): Promise<void> {
  const { error } = await supabase.from('posts').delete().eq('id', id)
  if (error) throw new Error(error.message)
}
