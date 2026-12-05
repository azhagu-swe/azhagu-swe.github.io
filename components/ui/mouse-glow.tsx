"use client"

import { useEffect, useRef, useSyncExternalStore } from "react"
import { cn } from "@/lib/utils"

const DESKTOP_POINTER_QUERY = "(min-width: 1024px) and (pointer: fine)"

function subscribeDesktopPointer(callback: () => void) {
    const mql = window.matchMedia(DESKTOP_POINTER_QUERY)
    mql.addEventListener("change", callback)
    return () => mql.removeEventListener("change", callback)
}

function getIsDesktopPointer() {
    return window.matchMedia(DESKTOP_POINTER_QUERY).matches
}

/**
 * Lightweight desktop-only cursor ambient glow using CSS custom properties + rAF.
 * Zero Framer Motion overhead and skips SSR / touch / mobile devices entirely.
 */
export function MouseGlow() {
    const isDesktopPointer = useSyncExternalStore(
        subscribeDesktopPointer,
        getIsDesktopPointer,
        () => false
    )
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!isDesktopPointer) {
            return
        }

        let rafId = 0
        const handleMouseMove = (e: MouseEvent) => {
            cancelAnimationFrame(rafId)
            rafId = requestAnimationFrame(() => {
                if (ref.current) {
                    ref.current.style.setProperty("--mouse-x", `${e.clientX}px`)
                    ref.current.style.setProperty("--mouse-y", `${e.clientY}px`)
                }
            })
        }

        window.addEventListener("mousemove", handleMouseMove, { passive: true })
        return () => {
            cancelAnimationFrame(rafId)
            window.removeEventListener("mousemove", handleMouseMove)
        }
    }, [isDesktopPointer])

    if (!isDesktopPointer) return null

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className={cn(
                "pointer-events-none fixed inset-0 z-[-1] overflow-hidden"
            )}
            style={{
                background:
                    "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), hsl(var(--primary) / 0.15), transparent 40%)",
            }}
        />
    )
}
