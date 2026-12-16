/**
 * Language-neutral data (slugs, dates, images, tech stacks, links).
 * All translatable copy lives in messages/<locale>.json and is merged in by `useContent()` (lib/i18n/content.ts).
 */

/** A titled block of a case study or post: paragraphs plus optional numbered steps. */
export interface Section {
  title: string
  paragraphs: string[]
  steps?: { title: string; text: string }[]
}

/** A portfolio project, rendered in the Selected Work list and as a case study. */
export interface Project {
  slug: string
  number: string
  title: string
  category: string
  summary: string
  stack: string[]
  date: string
  image: string
  liveUrl?: string
  sections: Section[]
}

/** A writing entry shown under Thinking. */
export interface Post {
  slug: string
  title: string
  date: string
  summary: string
  cover: string
  sections: Section[]
}

/** A professional project: what it was, what I built and what I was responsible for. */
export interface Experience {
  title: string
  role: string
  period: string
  summary: string
  features: string[]
  duties: string[]
  stack: string[]
}

/** A named group of skills. */
export interface SkillGroup {
  group: string
  items: string[]
}

/** An education entry. */
export interface Education {
  school: string
  degree: string
  period: string
}

/** A conviction: a short headline with one line of explanation. */
export interface Conviction {
  title: string
  text: string
}

/** A labelled external link. */
export interface SocialLink {
  label: string
  href: string
}

/** The profile with its translated fields. */
export interface Profile {
  name: string
  handle: string
  email: string
  phoneMasked: string
  cvPath: string
  eyebrow: string
  role: string
  headline: string
  bio: string[]
  location: string
}

/** Language-neutral part of a project. */
export interface ProjectData {
  slug: string
  number: string
  stack: string[]
  date: string
  image: string
  liveUrl?: string
}

/** Language-neutral part of a post. */
export interface PostData {
  slug: string
  date: string
  cover: string
}

/** Language-neutral part of a professional project. */
export interface ExperienceData {
  id: string
  stack: string[]
}

export const profileData = {
  name: 'Nguyễn Thái Minh Đức',
  handle: 'ngmnhdc',
  email: 'ngmnhdc@gmail.com',
  phoneMasked: '(+84) *** ** ** **',
  cvPath: '/assets/CV_NguyenThaiMinhDuc.pdf',
}

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/ngmnhdc' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ngmnhdc/' },
  { label: 'Dribbble', href: 'https://dribbble.com/ngmnhdc' },
  // { label: 'Facebook', href: 'https://facebook.com/ngmnhdc' },
  { label: 'Instagram', href: 'https://instagram.com/ngmnhdc' },
]

/** Education entries; school and degree are translated under `content.education.<id>`. */
export const educationData = [{ id: 'uit', period: '2018 - 2022' }]

/** Skill groups; labels are translated under `skills.<id>`, the items are technology names. */
export const skillGroupsData = [
  { id: 'programming', items: ['JavaScript', 'TypeScript', 'C / C++'] },
  { id: 'frontend', items: ['HTML5', 'CSS3'] },
  { id: 'frameworksUi', items: ['Angular', 'React', 'Next.js', 'Bootstrap', 'Tailwind CSS', 'PrimeNG / PrimeReact'] },
  { id: 'osTools', items: ['Windows', 'VS Code / Visual Studio', 'GitHub / GitLab', 'Figma', 'Jira', 'Confluence'] },
]

/** Professional projects, newest first; copy is translated under `content.experience.<id>`. */
export const experienceData: ExperienceData[] = [
  { id: 'sports-social', stack: ['Angular', 'TypeScript', 'PrimeNG', 'Tailwind CSS', 'Micro Frontend'] },
  { id: 'crm', stack: ['Angular', 'TypeScript', 'PrimeNG'] },
  { id: 'social-travel', stack: ['Angular', 'TypeScript', 'PrimeNG', 'Tailwind CSS', 'Leaflet Map'] },
  { id: 'eam', stack: ['ReactJS', 'JavaScript', 'PrimeReact'] },
]

/** Personal projects; copy is translated under `content.projects.<slug>`. */
export const projectData: ProjectData[] = [
  { slug: 'burger-home', number: '01', stack: ['ReactJS', 'SCSS'], date: '12/2021', image: '/images/projects/burger-home.png' },
  { slug: 'shopee-clone', number: '02', stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'], date: '09/2021', image: '/images/projects/clone-shopee.png' },
  { slug: 'minimal-closet', number: '03', stack: ['HTML', 'CSS', 'JavaScript', 'jQuery'], date: '07/2021', image: '/images/projects/minimal-closet.png' },
  {
    slug: 'portfolio',
    number: '04',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'EmailJS'],
    date: '12/2026',
    image: '/images/projects/my-portfolio.png',
    liveUrl: 'https://ngmnhdc.github.io/my-portfolio/',
  },
]

/** Posts; copy is translated under `content.posts.<slug>`. */
export const postData: PostData[] = [{ slug: 'rebuilding-my-portfolio', date: '2026-12-11', cover: '/images/projects/my-portfolio.png' }]
