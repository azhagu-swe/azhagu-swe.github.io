"use client"

import { Icon } from "@iconify/react"
import Link from "next/link"
import { motion } from "framer-motion"
import { MatrixWrapper } from "@/components/ui/matrix-wrapper"
import { EliteText } from "@/components/ui/elite-text"

const RECENT_WORKS = [
    {
        title: "Personal Portfolio & Blog",
        href: "/projects/personal-portfolio",
        status: "Live",
        date: "Dec 2024",
        type: "Next.js PWA",
    },
    {
        title: "FarmConnect: E-Commerce",
        href: "/projects/farm-connect",
        status: "Live",
        date: "Nov 2024",
        type: "Spring Boot + React",
    },
    {
        title: "Geohash Proximity Engine",
        href: "/projects/geohash-engine",
        status: "Completed",
        date: "May 2024",
        type: "Java Performance",
    },
]

export function RecentWorkList() {
    return (
        <MatrixWrapper className="flex flex-col gap-4 rounded-2xl border border-border/50 bg-card/30 p-6 backdrop-blur-md">
            <div className="flex items-center justify-between">
                <EliteText text="Recent Projects" className="text-lg font-semibold" delay={0.1} />
                <Link href="/projects" className="text-xs text-primary hover:underline">View All</Link>
            </div>

            <div className="space-y-4">
                {RECENT_WORKS.map((work, i) => (
                    <motion.div
                        key={work.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * i }}
                    >
                        <Link
                            href={work.href}
                            className="flex items-center justify-between p-3 rounded-xl bg-background/40 border border-transparent hover:border-primary/20 hover:bg-background/60 transition-all group"
                        >
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                    <Icon icon="lucide:folder-code" className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium group-hover:text-primary transition-colors">{work.title}</h4>
                                    <p className="text-xs text-muted-foreground">{work.type}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-xs text-muted-foreground hidden md:block">{work.date}</span>
                                <span className={`text-xs px-2 py-1 rounded-full ${work.status === 'Live' ? 'bg-emerald-500/10 text-emerald-500' :
                                    work.status === 'In Progress' ? 'bg-amber-500/10 text-amber-500' :
                                        'bg-blue-500/10 text-blue-500'
                                    }`}>
                                    {work.status}
                                </span>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </MatrixWrapper>
    )
}
