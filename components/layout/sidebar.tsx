"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import { useState, useSyncExternalStore } from "react"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"
import { siteConfig } from "@/config/site"
import { BrandIcon } from "@/components/icons"

interface SidebarProps {
    className?: string
    isOpen?: boolean
    isMobile?: boolean
    onClose?: () => void
}

const emptySubscribe = () => () => {}

export function Sidebar({ className }: SidebarProps) {
    const pathname = usePathname()
    const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)
    const [isCollapsed, setIsCollapsed] = useState(() => {
        if (typeof window === "undefined") return false
        return localStorage.getItem("sidebar-collapsed") === "true"
    })

    const toggleCollapse = () => {
        const newState = !isCollapsed
        setIsCollapsed(newState)
        localStorage.setItem("sidebar-collapsed", String(newState))
    }

    const { theme } = useTheme()

    const getThemeLabel = () => {
        if (!mounted) return "Appearance"
        switch (theme) {
            case "light":
                return "Light Mode"
            case "dark":
                return "Dark Mode"
            default:
                return "Appearance"
        }
    }

    return (
        <aside
            className={cn(
                "hidden lg:flex h-full flex-col border-r border-border bg-card/50 backdrop-blur-sm relative transition-[width] duration-300 ease-in-out",
                isCollapsed ? "w-[80px]" : "w-[280px]",
                className
            )}
        >
            {/* Collapse Toggle Button */}
            <Button
                variant="ghost"
                size="icon"
                className="absolute -right-3 top-6 z-50 h-6 w-6 rounded-full border border-border bg-background shadow-md hover:bg-primary/10 text-primary hover:text-primary hidden lg:flex"
                onClick={toggleCollapse}
                aria-label={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
                {isCollapsed ? (
                    <ChevronRight className="h-3 w-3" />
                ) : (
                    <ChevronLeft className="h-3 w-3" />
                )}
            </Button>

            <div className={cn("p-6 flex items-center", isCollapsed ? "justify-center" : "justify-start")}>
                <div className="flex items-center gap-2 font-bold text-2xl">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 overflow-hidden relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/favicon/dark/favicon-32x32.png"
                            alt="Logo"
                            width={32}
                            height={32}
                            className="w-8 h-8 object-cover"
                        />
                    </div>
                    {!isCollapsed && (
                        <span className="overflow-hidden whitespace-nowrap">
                            Azhagu.swe
                        </span>
                    )}
                </div>
            </div>

            <div className="flex-1 px-4 py-2 flex flex-col justify-between overflow-y-auto overflow-x-hidden scrollbar-thin">
                {/* Top Section: Portfolio */}
                <div className="flex flex-col gap-2">
                    {siteConfig.sidebarNav.portfolio.map((item) => {
                        const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`))
                        const badge = (item as { badge?: string }).badge
                        return (
                            <Link key={item.href} href={item.href}>
                                <div
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden",
                                        isActive
                                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                            : "hover:bg-primary/10 hover:text-primary text-muted-foreground hover:shadow-[0_0_20px_hsla(142,70%,50%,0.2)]",
                                        isCollapsed && "justify-center px-2"
                                    )}
                                    title={isCollapsed ? item.title : undefined}
                                >
                                    <BrandIcon icon={item.icon} className="w-5 h-5 shrink-0 z-10" />
                                    {!isCollapsed && (
                                        <div className="flex items-center gap-2 z-10">
                                            <span className="font-medium whitespace-nowrap overflow-hidden">
                                                {item.title}
                                            </span>
                                            {badge && (
                                                <span className="px-1.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-wider border border-emerald-500/20">
                                                    {badge}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                    {isActive && (
                                        <div className="absolute inset-0 bg-primary z-0">
                                            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-t from-white/20 to-transparent" />
                                        </div>
                                    )}
                                </div>
                            </Link>
                        )
                    })}
                </div>

                {/* Bottom Section: Content */}
                <div className="flex flex-col gap-2 pt-4 border-t border-border/50 mt-4">
                    {!isCollapsed && (
                        <h4 className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1">
                            Content
                        </h4>
                    )}
                    {siteConfig.sidebarNav.content.map((item) => {
                        const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`))
                        return (
                            <Link key={item.href} href={item.href}>
                                <div
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden",
                                        isActive
                                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                            : "hover:bg-primary/10 hover:text-primary text-muted-foreground hover:shadow-[0_0_20px_hsla(142,70%,50%,0.2)]",
                                        isCollapsed && "justify-center px-2"
                                    )}
                                    title={isCollapsed ? item.title : undefined}
                                >
                                    <BrandIcon icon={item.icon} className="w-5 h-5 shrink-0 z-10" />
                                    {!isCollapsed && (
                                        <span className="font-medium whitespace-nowrap overflow-hidden z-10">
                                            {item.title}
                                        </span>
                                    )}
                                    {isActive && (
                                        <div className="absolute inset-0 bg-primary z-0">
                                            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-t from-white/20 to-transparent" />
                                        </div>
                                    )}
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>

            <div className={cn("p-6 border-t border-border", isCollapsed && "p-4")}>
                <div className={cn("flex items-center rounded-xl bg-secondary/50", isCollapsed ? "justify-center p-2" : "justify-between p-4")}>
                    {!isCollapsed && (
                        <div className="flex flex-col overflow-hidden">
                            <span className="text-sm font-semibold whitespace-nowrap">{getThemeLabel()}</span>
                        </div>
                    )}
                    <ThemeToggle />
                </div>
            </div>
        </aside>
    )
}
