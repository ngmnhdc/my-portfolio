import { useMessages } from 'next-intl'
import { useMemo } from 'react'
import {
  // type Conviction,
  type Education,
  type Experience,
  type Post,
  type Profile,
  type Project,
  type Section,
  type SkillGroup,
  educationData,
  experienceData,
  postData,
  profileData,
  projectData,
  skillGroupsData,
} from '~/lib/content'
import type en from '~/messages/en.json'

/** Shape of a messages file, taken from the English one. */
export type Messages = typeof en

/** Fully localized content, merged from the language-neutral data and the active messages. */
export interface Content {
  profile: Profile
  now: string
  highlights: string[]
  education: Education[]
  skills: SkillGroup[]
  // convictions: Conviction[]
  experience: Experience[]
  projects: Project[]
  posts: Post[]
}

type ExperienceCopy = Omit<Experience, 'stack'>
type ProjectCopy = Pick<Project, 'title' | 'category' | 'summary'> & { sections: Section[] }
type PostCopy = Pick<Post, 'title' | 'summary'> & { sections: Section[] }

/** Merges the language-neutral data with the translated copy of one locale. */
export function buildContent(messages: Messages): Content {
  const { content, skills } = messages
  const educationCopy: Record<string, Pick<Education, 'school' | 'degree'>> = content.education
  const experienceCopy: Record<string, ExperienceCopy> = content.experience
  const projectCopy: Record<string, ProjectCopy> = content.projects
  const postCopy: Record<string, PostCopy> = content.posts
  const skillLabels: Record<string, string> = skills

  return {
    profile: { ...profileData, ...content.profile },
    now: content.now,
    highlights: content.highlights,
    education: educationData.map(({ id, period }) => ({ ...educationCopy[id], period })),
    skills: skillGroupsData.map(({ id, items }) => ({ group: skillLabels[id], items })),
    // convictions: content.convictions,
    experience: experienceData.map(({ id, stack }) => ({ ...experienceCopy[id], stack })),
    projects: projectData.map((data) => ({ ...data, ...projectCopy[data.slug] })),
    posts: postData.map((data) => ({ ...data, ...postCopy[data.slug] })),
  }
}

/** Returns the content in the active language. */
export function useContent(): Content {
  const messages = useMessages() as Messages
  return useMemo(() => buildContent(messages), [messages])
}
