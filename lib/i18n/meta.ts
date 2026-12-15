import en from '~/messages/en.json'

/** Title and summary of one item, used for server-rendered (English) page metadata. */
interface ItemMeta {
  title: string
  summary: string
}

const projects: Record<string, ItemMeta> = en.content.projects
const posts: Record<string, ItemMeta> = en.content.posts

/** English metadata of a project, or undefined for an unknown slug. */
export function englishProjectMeta(slug: string): ItemMeta | undefined {
  return projects[slug]
}

/** English metadata of a post, or undefined for an unknown slug. */
export function englishPostMeta(slug: string): ItemMeta | undefined {
  return posts[slug]
}
