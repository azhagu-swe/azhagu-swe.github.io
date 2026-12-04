import Link from "next/link"
import { FolderCode } from "lucide-react"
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
                <EliteText text="Recent Projects" as="h2" className="text-lg font-semibold" />
                <Link
                    href="/projects"
                    className="text-xs font-medium text-primary hover:underline rounded-sm px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    View All
                </Link>
            </div>

            <div className="space-y-4">
                {RECENT_WORKS.map((work) => (
                    <div key={work.href}>
                        <Link
                            href={work.href}
                            className="flex items-center justify-between p-3 rounded-xl bg-background/40 border border-transparent hover:border-primary/20 hover:bg-background/60 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                    <FolderCode className="h-5 w-5" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-medium group-hover:text-primary transition-colors">{work.title}</h3>
                                    <p className="text-xs text-muted-foreground">{work.type}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-xs text-muted-foreground hidden md:block">{work.date}</span>
                                <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${work.status === 'Live' ? 'bg-primary/10 text-primary border-primary/20' :
                                    work.status === 'In Progress' ? 'bg-secondary text-secondary-foreground border-border' :
                                        'bg-muted text-foreground border-border'
                                    }`}>
                                    {work.status}
                                </span>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </MatrixWrapper>
    )
}
