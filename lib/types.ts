import { Post as VelitePost, Project as VeliteProject, Tutorial as VeliteTutorial } from '@/.velite'

export type { VelitePost, VeliteProject, VeliteTutorial }

export interface Frontmatter {
    title: string
    date: string
    description: string
    image?: string
    tags?: string[]
    published?: boolean
    demoUrl?: string
    repoUrl?: string
    author?: string
}

export interface Post {
    slug: string
    frontmatter: Frontmatter
    content: string
    readingTime: string
}

export interface SearchIndexItem {
    slug: string
    frontmatter: {
        title: string
    }
}

// Data Types
export interface SocialLink {
    platform: string
    icon: string
    link: string
    username: string
    color: string
}

export interface ExperienceRole {
    title: string
    company: string
    duration: string
    location: string
    responsibilities: string[]
    techStack: string[]
}

export interface SkillCategory {
    title: string
    skills: string
}

export interface Certification {
    description: string
    img: string
}

export interface Achievement {
    description: string
    img: string
}

export interface ProjectData {
    title: string
    description: string
    metadata: {
        title: string
        description: string
    }
}
