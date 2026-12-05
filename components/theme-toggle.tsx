"use client"

import * as React from "react"
import { Contrast, Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

const THEME_ORDER = ["light", "dark", "abyss", "paper"] as const
type AppTheme = (typeof THEME_ORDER)[number]

const THEME_LABELS: Record<AppTheme, string> = {
    light: "Light",
    dark: "Dark",
    abyss: "Abyss",
    paper: "Paper",
}

const emptySubscribe = () => () => {}

export function ThemeToggle() {
    const { theme, resolvedTheme, setTheme } = useTheme()
    const mounted = React.useSyncExternalStore(emptySubscribe, () => true, () => false)

    if (!mounted) {
        // Show a placeholder Sun icon during SSR/hydration to prevent layout shift
        return (
            <Button
                variant="ghost"
                size="icon"
                className="h-11 w-11 lg:h-9 lg:w-9 p-0 rounded-full relative overflow-hidden"
                aria-label="Toggle theme"
            >
                <div className="relative w-5 h-5 flex items-center justify-center">
                    <Sun className="h-full w-full text-foreground opacity-70" />
                </div>
            </Button>
        )
    }

    const activeTheme: AppTheme = THEME_ORDER.includes(theme as AppTheme)
        ? (theme as AppTheme)
        : resolvedTheme === "dark"
            ? "dark"
            : "light"

    const nextTheme: AppTheme =
        THEME_ORDER[(THEME_ORDER.indexOf(activeTheme) + 1) % THEME_ORDER.length] ?? "light"

    const cycleTheme = () => {
        setTheme(nextTheme)
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={cycleTheme}
            aria-label={`Theme: ${THEME_LABELS[activeTheme]}. Switch to ${THEME_LABELS[nextTheme]} mode`}
            title={`Theme: ${THEME_LABELS[activeTheme]} (click for ${THEME_LABELS[nextTheme]})`}
            className="h-11 w-11 lg:h-9 lg:w-9 p-0 rounded-full relative overflow-hidden transition-colors motion-reduce:transition-none hover:bg-primary/10 hover:text-primary group"
        >
            <div className="relative w-5 h-5 flex items-center justify-center">
                <Sun aria-hidden="true" className={`absolute inset-0 h-full w-full transition-all duration-300 motion-reduce:transition-none ${activeTheme === "light" ? "opacity-100 rotate-0 scale-100 text-foreground" : "opacity-0 -rotate-90 scale-0"}`} />
                <Moon aria-hidden="true" className={`absolute inset-0 h-full w-full transition-all duration-300 motion-reduce:transition-none ${activeTheme === "dark" ? "opacity-100 rotate-0 scale-100 text-foreground" : "opacity-0 rotate-90 scale-0"}`} />
                <Monitor aria-hidden="true" className={`absolute inset-0 h-full w-full transition-all duration-300 motion-reduce:transition-none ${activeTheme === "abyss" ? "opacity-100 rotate-0 scale-100 text-foreground" : "opacity-0 rotate-90 scale-0"}`} />
                <Contrast aria-hidden="true" className={`absolute inset-0 h-full w-full transition-all duration-300 motion-reduce:transition-none ${activeTheme === "paper" ? "opacity-100 rotate-0 scale-100 text-foreground" : "opacity-0 -rotate-90 scale-0"}`} />
            </div>
        </Button>
    )
}
