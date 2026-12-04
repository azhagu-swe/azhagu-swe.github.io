"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import {
    FileText,
    Briefcase,
    Home,
    Github,
    Linkedin,
    Twitter,
    Mail,
    Moon,
    Sun,
    Monitor
} from "lucide-react"

import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command"
import type { SearchIndexItem } from "@/lib/types"

interface CommandMenuProps {
    posts?: SearchIndexItem[]
    projects?: SearchIndexItem[]
    defaultOpen?: boolean
}

export function CommandMenu({ posts: initialPosts = [], projects: initialProjects = [], defaultOpen = false }: CommandMenuProps) {
    const [open, setOpen] = React.useState(defaultOpen)
    const [posts, setPosts] = React.useState<SearchIndexItem[]>(initialPosts)
    const [projects, setProjects] = React.useState<SearchIndexItem[]>(initialProjects)
    const router = useRouter()
    const { setTheme } = useTheme()

    React.useEffect(() => {
        if (posts.length > 0 || projects.length > 0) return
        let cancelled = false
        fetch("/search-index.json")
            .then((res) => (res.ok ? res.json() : null))
            .then((data: { posts?: SearchIndexItem[]; projects?: SearchIndexItem[] } | null) => {
                if (cancelled || !data) return
                if (Array.isArray(data.posts)) setPosts(data.posts)
                if (Array.isArray(data.projects)) setProjects(data.projects)
            })
            .catch(() => {})
        return () => {
            cancelled = true
        }
    }, [posts.length, projects.length])

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen((prev) => !prev)
            }
        }

        const openCommandMenu = () => setOpen(true)

        document.addEventListener("keydown", down)
        document.addEventListener("open-command-menu", openCommandMenu)
        return () => {
            document.removeEventListener("keydown", down)
            document.removeEventListener("open-command-menu", openCommandMenu)
        }
    }, [])

    const runCommand = (command: () => unknown) => {
        setOpen(false)
        command()
    }

    return (
        <CommandDialog open={open} onOpenChange={setOpen}>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
                <CommandEmpty>No results found.</CommandEmpty>

                <CommandGroup heading="Pages">
                    <CommandItem onSelect={() => runCommand(() => router.push('/'))}>
                        <Home className="mr-2 h-4 w-4" />
                        <span>Home</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => router.push('/projects'))}>
                        <Briefcase className="mr-2 h-4 w-4" />
                        <span>Projects</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => router.push('/blog'))}>
                        <FileText className="mr-2 h-4 w-4" />
                        <span>Blog</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => router.push('/resume'))}>
                        <FileText className="mr-2 h-4 w-4" />
                        <span>Resume</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => router.push('/contact'))}>
                        <Mail className="mr-2 h-4 w-4" />
                        <span>Contact</span>
                    </CommandItem>
                </CommandGroup>

                <CommandSeparator />

                {projects.length > 0 && (
                    <>
                        <CommandGroup heading="Projects">
                            {projects.slice(0, 5).map((project) => (
                                <CommandItem key={project.slug} onSelect={() => runCommand(() => router.push(`/projects/${project.slug}`))}>
                                    <Briefcase className="mr-2 h-4 w-4" />
                                    <span>{project.frontmatter.title}</span>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                        <CommandSeparator />
                    </>
                )}

                {posts.length > 0 && (
                    <>
                        <CommandGroup heading="Recent Posts">
                            {posts.slice(0, 5).map((post) => (
                                <CommandItem key={post.slug} onSelect={() => runCommand(() => router.push(`/blog/${post.slug}`))}>
                                    <FileText className="mr-2 h-4 w-4" />
                                    <span>{post.frontmatter.title}</span>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                        <CommandSeparator />
                    </>
                )}

                <CommandGroup heading="Theme">
                    <CommandItem onSelect={() => runCommand(() => setTheme("light"))}>
                        <Sun className="mr-2 h-4 w-4" />
                        <span>Light Mode</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => setTheme("dark"))}>
                        <Moon className="mr-2 h-4 w-4" />
                        <span>Dark Mode</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => setTheme("abyss"))}>
                        <Monitor className="mr-2 h-4 w-4" />
                        <span>Abyss Mode</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => setTheme("paper"))}>
                        <Sun className="mr-2 h-4 w-4" />
                        <span>Paper Mode</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => setTheme("system"))}>
                        <Monitor className="mr-2 h-4 w-4" />
                        <span>System</span>
                    </CommandItem>
                </CommandGroup>

                <CommandSeparator />

                <CommandGroup heading="Social">
                    <CommandItem onSelect={() => runCommand(() => window.open("https://github.com/azhagu-swe", "_blank", "noopener,noreferrer"))}>
                        <Github className="mr-2 h-4 w-4" />
                        <span>GitHub</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => window.open("https://linkedin.com/in/azhagu-swe", "_blank", "noopener,noreferrer"))}>
                        <Linkedin className="mr-2 h-4 w-4" />
                        <span>LinkedIn</span>
                    </CommandItem>
                    <CommandItem onSelect={() => runCommand(() => window.open("https://twitter.com/azhagu_swe", "_blank", "noopener,noreferrer"))}>
                        <Twitter className="mr-2 h-4 w-4" />
                        <span>Twitter</span>
                    </CommandItem>
                </CommandGroup>
            </CommandList>
        </CommandDialog>
    )
}
