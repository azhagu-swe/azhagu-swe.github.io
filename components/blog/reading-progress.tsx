"use client"

import { useEffect, useRef } from "react"

export function ReadingProgress() {
    const barRef = useRef<HTMLDivElement>(null)
    const glowRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        let rafId = 0
        const scrollEl = document.getElementById("main-content")

        const updateProgress = () => {
            cancelAnimationFrame(rafId)
            rafId = requestAnimationFrame(() => {
                const scrollTop = scrollEl ? scrollEl.scrollTop : window.scrollY
                const docHeight = scrollEl
                    ? scrollEl.scrollHeight - scrollEl.clientHeight
                    : document.documentElement.scrollHeight - window.innerHeight
                const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0
                const visible = scrollTop > 100 ? "1" : "0"

                if (barRef.current) {
                    barRef.current.style.transform = `scaleX(${progress})`
                    barRef.current.style.opacity = visible
                }
                if (glowRef.current) {
                    glowRef.current.style.transform = `scaleX(${progress})`
                    glowRef.current.style.opacity = visible
                }
            })
        }

        const target: HTMLElement | Window = scrollEl ?? window
        target.addEventListener("scroll", updateProgress, { passive: true })
        updateProgress()
        return () => {
            cancelAnimationFrame(rafId)
            target.removeEventListener("scroll", updateProgress)
        }
    }, [])

    return (
        <>
            <div
                ref={barRef}
                className="fixed top-0 left-0 right-0 h-1 z-50 origin-left bg-gradient-to-r from-primary via-accent to-primary transition-opacity duration-300 motion-reduce:transition-none opacity-0"
                style={{ transform: "scaleX(0)" }}
            />
            <div
                ref={glowRef}
                className="fixed top-0 left-0 right-0 h-1 z-40 origin-left bg-primary/20 blur-sm transition-opacity duration-300 motion-reduce:transition-none opacity-0"
                style={{ transform: "scaleX(0)" }}
            />
        </>
    )
}
