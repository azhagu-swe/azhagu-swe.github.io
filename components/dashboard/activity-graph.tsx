"use client"

import { useEffect, useMemo, useSyncExternalStore } from "react"
import { motion } from "framer-motion"
import { MatrixWrapper } from "@/components/ui/matrix-wrapper"
import { EliteText } from "@/components/ui/elite-text"
import { Icon } from "@iconify/react"
import { LUXURY_EASING } from "@/lib/motion"
import {
    type GitHubEventSummary,
    readClientCache,
    writeClientCache,
} from "@/lib/github-cache"

interface WeekData {
    week: string
    contributions: number
}

const GITHUB_USERNAME = "azhagu-swe"
const CACHE_KEY = `gh:events:${GITHUB_USERNAME}`
const DETERMINISTIC_COUNTS = [6, 9, 4, 12, 8, 14, 7, 11, 5, 13, 9, 10]
const emptySubscribe = () => () => { }

function getWeekLabel(date: Date): string {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    return `${months[date.getUTCMonth()]} ${Math.ceil(date.getUTCDate() / 7)}`
}

function processGitHubEvents(events: GitHubEventSummary[]): { data: WeekData[], total: number } {
    if (!events || !Array.isArray(events)) {
        return { data: [], total: 0 }
    }

    const weekMap = new Map<string, number>()
    const referenceDate = events[0]?.created_at ? new Date(events[0].created_at) : new Date()

    for (let i = 0; i < 12; i++) {
        const weekStart = new Date(referenceDate)
        weekStart.setUTCDate(weekStart.getUTCDate() - i * 7)
        weekMap.set(getWeekLabel(weekStart), 0)
    }

    let total = 0
    events.forEach((event) => {
        const eventDate = new Date(event.created_at)
        const weekLabel = getWeekLabel(eventDate)
        if (weekMap.has(weekLabel)) {
            weekMap.set(weekLabel, (weekMap.get(weekLabel) || 0) + 1)
            total++
        }
    })

    const data = Array.from(weekMap.entries())
        .map(([week, contributions]) => ({ week, contributions }))
        .reverse()

    return { data, total }
}

function getFallbackWeeklyData(): { data: WeekData[], total: number } {
    const data: WeekData[] = DETERMINISTIC_COUNTS.map((contributions, idx) => ({
        week: `W${idx + 1}`,
        contributions,
    }))
    return { data, total: data.reduce((sum, d) => sum + d.contributions, 0) }
}

export function ActivityGraph({ initialData = null }: { initialData?: GitHubEventSummary[] | null }) {
    useEffect(() => {
        if (initialData && initialData.length > 0) {
            writeClientCache(CACHE_KEY, initialData)
        }
    }, [initialData])

    const clientCached = useSyncExternalStore(
        emptySubscribe,
        () => (initialData && initialData.length > 0 ? null : readClientCache<GitHubEventSummary[]>(CACHE_KEY)),
        () => null
    )

    const { data: weeklyData, total: totalContributions } = useMemo(() => {
        const source = initialData && initialData.length > 0 ? initialData : clientCached
        if (source && source.length > 0) {
            return processGitHubEvents(source)
        }
        return getFallbackWeeklyData()
    }, [initialData, clientCached])

    const maxContributions = Math.max(...weeklyData.map((d) => d.contributions), 1)

    return (
        <MatrixWrapper className="relative h-fit w-full rounded-2xl border border-border/50 bg-card/30 p-5 backdrop-blur-md">
            {/* Header Row */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                        <Icon icon="mdi:github" className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <EliteText
                            text="Activity"
                            className="text-base font-semibold"
                            delay={0.1}
                        />
                        <p className="text-[11px] text-muted-foreground">Code commits over time</p>
                    </div>
                </div>

                {/* Live Badge */}
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-primary/10 border border-primary/20">
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
                    </span>
                    <span className="text-[10px] font-medium text-primary">Live</span>
                </div>
            </div>

            {/* Stats Row */}
            <div className="flex gap-6 mb-6">
                <div>
                    <div className="text-2xl font-bold text-foreground">{totalContributions}</div>
                    <div className="text-[10px] text-muted-foreground uppercase tracking-wider">This Quarter</div>
                </div>
                <a
                    href={`https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors self-end pb-1"
                >
                    @{GITHUB_USERNAME}
                    <Icon icon="lucide:external-link" className="w-3 h-3" />
                </a>
            </div>

            {/* Bar Chart - Clean & Minimal */}
            <div className="flex items-end gap-2 h-20">
                {weeklyData.map((data, idx) => {
                    const height = Math.max((data.contributions / maxContributions) * 100, 8)
                    return (
                        <motion.div
                            key={idx}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: `${height}%`, opacity: 1 }}
                            transition={{
                                delay: idx * 0.05,
                                duration: 0.4,
                                ease: LUXURY_EASING.weighted,
                            }}
                            className="flex-1 bg-primary/30 hover:bg-primary/60 rounded-t transition-colors cursor-pointer group relative"
                            title={`${data.week}: ${data.contributions} events`}
                        >
                            {/* Tooltip */}
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                <div className="bg-foreground text-background text-[10px] px-2 py-1 rounded whitespace-nowrap font-medium">
                                    {data.contributions}
                                </div>
                            </div>
                        </motion.div>
                    )
                })}
            </div>

            {/* Week Labels */}
            <div className="flex gap-2 mt-2">
                {weeklyData.filter((_, i) => i % 3 === 0).map((data, idx) => (
                    <div key={idx} className="flex-1 text-[9px] text-muted-foreground text-center">
                        {data.week}
                    </div>
                ))}
            </div>
        </MatrixWrapper>
    )
}
