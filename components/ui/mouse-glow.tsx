"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

/**
 * Lightweight desktop-only cursor ambient glow using CSS custom properties + rAF.
 * Zero Framer Motion overhead and skips touch/mobile devices entirely.
 */
export function MouseGlow() {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) {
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
    }, [])

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className={cn(
                "pointer-events-none fixed inset-0 z-[-1] overflow-hidden hidden lg:block"
            )}
            style={{
                background:
                    "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), hsla(var(--primary), 0.15), transparent 40%)",
            }}
        />
    )
}
