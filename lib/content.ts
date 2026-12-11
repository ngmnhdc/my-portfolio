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

/** A labelled external link. */
export interface SocialLink {
    label: string
    href: string
}

export const profile = {
    name: 'Nguyễn Thái Minh Đức',
    handle: 'ngmnhdc',
    role: 'Frontend developer & UI designer',
    eyebrow: 'Open to junior frontend roles',
    headline: 'Clean interfaces, built with care.',
    bio: [
        "I'm a final-year Information Technology student at the University of Information Technology (VNU-HCM). I build websites that feel modern, stay readable and work on every screen.",
        'My focus is frontend development and UI design: turning a rough idea into a layout people can use without thinking about it.',
    ],
    email: 'ngmnhdc@gmail.com',
    phoneMasked: '(+84) *** ** ** **',
    location: 'Cau Kieu Ward, Ho Chi Minh City, Vietnam',
    cvPath: '/assets/CV_NguyenThaiMinhDuc.pdf',
}

export const socials: SocialLink[] = [
    { label: 'GitHub', href: 'https://github.com/ngmnhdc' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/ngmnhdc/' },
    { label: 'Dribbble', href: 'https://dribbble.com/ngmnhdc' },
    // { label: 'Facebook', href: 'https://facebook.com/ngmnhdc' },
    { label: 'Instagram', href: 'https://instagram.com/ngmnhdc' },
]

export const now =
    'Finishing my degree while sharpening my React skills and learning how designers and developers can hand work off with less friction.'

export const education = [
    {
        school: 'University of Information Technology, VNU-HCM',
        degree: 'Bachelor Degree in Information Technology',
        period: '2018 - 2022',
        note: 'Web development, software engineering and UI design coursework.',
    },
]

export const skills: { group: string; items: string[] }[] = [
    { group: 'Languages', items: ['HTML', 'CSS / SCSS', 'JavaScript'] },
    { group: 'Frameworks & libraries', items: ['React', 'Bootstrap', 'jQuery', 'Material UI'] },
    { group: 'Design', items: ['UI design', 'Responsive layout', 'Visual hierarchy'] },
    { group: 'Tools', items: ['Git & GitHub', 'EmailJS', 'GitHub Pages'] },
]

export const convictions = [
    {
        title: 'Clarity beats cleverness.',
        text: 'If a layout needs explaining, it needs another pass.',
    },
    {
        title: 'Build the whole thing.',
        text: 'A page is finished when it handles loading, errors, empty states and small screens, not just the happy path.',
    },
    {
        title: 'Keep learning in public.',
        text: 'Every project is a chance to try one thing I have not done before.',
    },
]

export const projects: Project[] = [
    {
        slug: 'burger-home',
        number: '01',
        title: 'Burger Home',
        category: 'Landing page',
        summary: 'A landing page for a burger restaurant that puts the menu and the story first.',
        stack: ['ReactJS', 'SCSS'],
        date: '12/2021',
        image: '/images/projects/burger-home.png',
        sections: [
            {
                title: 'Overview',
                paragraphs: [
                    'Burger Home is a single-page site for a restaurant. It introduces the place, shows the products and makes it easy to get in touch.',
                    'It was my first project built fully in React with SCSS, so I used it to practise component structure and styling at scale.',
                ],
            },
            {
                title: 'Approach',
                paragraphs: ['I split the page into small, reusable sections and kept all spacing and colour decisions in shared SCSS variables.'],
                steps: [
                    { title: 'Structure', text: 'Hero, menu, about and contact, each as its own component.' },
                    { title: 'Style', text: 'SCSS variables and mixins for colour, type and breakpoints.' },
                    { title: 'Responsive', text: 'Mobile-first layout that scales up to desktop.' },
                ],
            },
            {
                title: 'Reflection',
                paragraphs: ['Working with components made repeated UI easy to change in one place, and it changed how I plan every project since.'],
            },
        ],
    },
    {
        slug: 'shopee-clone',
        number: '02',
        title: 'Shopee Clone',
        category: 'UI replication',
        summary: 'A pixel-careful recreation of the Shopee storefront to learn how a large e-commerce UI is built.',
        stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
        date: '09/2021',
        image: '/images/projects/clone-shopee.png',
        sections: [
            {
                title: 'Overview',
                paragraphs: [
                    'I rebuilt the Shopee storefront UI to understand how a dense, product-heavy interface is organised.',
                    'The goal was accuracy: matching layout, spacing and hierarchy rather than inventing something new.',
                ],
            },
            {
                title: 'Approach',
                paragraphs: ['I studied the original page, broke it into reusable blocks and recreated each one with the Bootstrap grid plus custom CSS.'],
                steps: [
                    { title: 'Study', text: 'Mapped header, categories, product grid and footer.' },
                    { title: 'Build', text: 'Bootstrap grid for layout, custom CSS for details.' },
                    { title: 'Compare', text: 'Checked spacing and type against the original.' },
                ],
            },
            {
                title: 'Reflection',
                paragraphs: ['Copying a real product taught me how much careful spacing and hierarchy hold a busy page together.'],
            },
        ],
    },
    {
        slug: 'minimal-closet',
        number: '03',
        title: 'The Minimal Closet',
        category: 'E-commerce',
        summary: 'An online store for a clothing brand, designed to keep the products in focus.',
        stack: ['HTML', 'CSS', 'JavaScript', 'jQuery'],
        date: '07/2021',
        image: '/images/projects/minimal-closet.png',
        sections: [
            {
                title: 'Overview',
                paragraphs: [
                    'The Minimal Closet is an e-commerce site for a clothing brand. The layout is deliberately quiet so photography does the selling.',
                ],
            },
            {
                title: 'Approach',
                paragraphs: ['A restrained palette, generous whitespace and simple product cards. jQuery handled the interactive parts.'],
                steps: [
                    { title: 'Layout', text: 'Grid-based product listing with clear hierarchy.' },
                    { title: 'Interaction', text: 'Small jQuery behaviours for navigation and product views.' },
                ],
            },
            {
                title: 'Reflection',
                paragraphs: ['This was my first full store layout. It taught me that removing elements is often harder, and better, than adding them.'],
            },
        ],
    },
    {
        slug: 'portfolio',
        number: '04',
        title: 'This Portfolio',
        category: 'Personal site',
        summary: 'My portfolio, rebuilt from a React app into a fast, static Next.js site.',
        stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'EmailJS'],
        date: '12/2026',
        image: '/images/projects/my-portfolio.png',
        liveUrl: 'https://ngmnhdc.github.io/my-portfolio/',
        sections: [
            {
                title: 'Overview',
                paragraphs: [
                    'My first portfolio was a Create React App site. This version keeps the content but moves to Next.js, a typed content model and a calmer editorial design.',
                ],
            },
            {
                title: 'Approach',
                paragraphs: ['Content lives in typed data, pages are statically exported, and the contact form validates every field before sending.'],
                steps: [
                    { title: 'Content', text: 'Projects, posts and resume data kept in one typed module.' },
                    { title: 'Design', text: 'A paper-and-hairline look with light and dark themes.' },
                    { title: 'Ship', text: 'Static export deployed to GitHub Pages.' },
                ],
            },
            {
                title: 'Reflection',
                paragraphs: ['Separating content from layout made the site much easier to extend and to keep consistent.'],
            },
        ],
    },
]

export const posts: Post[] = [
    {
        slug: 'rebuilding-my-portfolio',
        title: 'Rebuilding my portfolio',
        date: '2026-12-11',
        summary: 'Why I moved from Create React App to Next.js, and what I changed along the way.',
        cover: '/images/projects/my-portfolio.png',
        sections: [
            {
                title: 'Why rebuild',
                paragraphs: [
                    'My first portfolio did its job, but it was one long scroll with the content tangled into the layout.',
                    'I wanted separate pages for work, writing, about and resume, and a structure I could grow without rewriting.',
                ],
            },
            {
                title: 'What changed',
                paragraphs: ['Content now lives in typed data, each project has its own page, and the design is quieter so the work stands out.'],
            },
            {
                title: 'What is next',
                paragraphs: ['More case studies, and writing about what I learn as I build.'],
            },
        ],
    },
]

/** Finds a project by slug. */
export function getProject(slug: string): Project | undefined {
    return projects.find((project) => project.slug === slug)
}

/** Finds a post by slug. */
export function getPost(slug: string): Post | undefined {
    return posts.find((post) => post.slug === slug)
}
