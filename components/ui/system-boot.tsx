"use client"

import { useState, useEffect, useRef } from "react"
import { useTheme } from "next-themes"

const BOOT_SEQUENCES = [
    "[OK] Initializing Core Kernel...",
    "[OK] Loading System Architect Modules...",
    "[OK] Establishing Secure Banking Uplink...",
    "[OK] Syncing Geohash Engine (1M+ nodes)...",
    "[OK] Redis Cache Optimization Engaged (40% boost)...",
    "[OK] Spring Boot Microservices Ready.",
    "[OK] Next.js Hydration Protocol Active.",
    "DECODING ABYSS PROTOCOL...",
    "ACCESS GRANTED."
]

export function SystemBoot() {
    const { theme } = useTheme()
    const [isVisible, setIsVisible] = useState(false)
    const [currentLine, setCurrentLine] = useState(0)
    const hasBootedRef = useRef(false)

    useEffect(() => {
        if (theme !== "abyss") {
            hasBootedRef.current = false
            return
        }

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (hasBootedRef.current) return
        hasBootedRef.current = true

        if (prefersReducedMotion) return

        let timer: ReturnType<typeof setTimeout>
        let lineIndex = 0

        const runSequence = () => {
            if (lineIndex < BOOT_SEQUENCES.length) {
                setCurrentLine(lineIndex)
                lineIndex++
                timer = setTimeout(runSequence, 150 + Math.random() * 200)
            } else {
                timer = setTimeout(() => setIsVisible(false), 800)
            }
        }

        timer = setTimeout(() => {
            setIsVisible(true)
            runSequence()
        }, 0)

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                clearTimeout(timer)
                setIsVisible(false)
            }
        }
        window.addEventListener("keydown", onKeyDown)

        return () => {
            clearTimeout(timer)
            window.removeEventListener("keydown", onKeyDown)
        }
    }, [theme])

    if (!isVisible || theme !== "abyss") return null

    return (
        <div
            role="status"
            aria-label="Abyss theme boot sequence"
            onClick={() => setIsVisible(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background font-mono text-primary p-6 overflow-hidden select-none cursor-pointer"
        >
            <div className="max-w-2xl w-full">
                <div className="flex items-center gap-2 mb-4 border-b border-primary/20 pb-2">
                    <div aria-hidden="true" className="w-3 h-3 rounded-full bg-destructive/60" />
                    <div aria-hidden="true" className="w-3 h-3 rounded-full bg-warning/60" />
                    <div aria-hidden="true" className="w-3 h-3 rounded-full bg-primary/60" />
                    <span className="text-xs opacity-50 ml-2 uppercase tracking-widest">Architect System v2.0.26</span>
                </div>

                <div className="space-y-1">
                    {BOOT_SEQUENCES.slice(0, currentLine + 1).map((line, idx) => (
                        <div
                            key={idx}
                            className={`${idx === currentLine ? "text-primary" : "text-primary/40"} text-sm md:text-base`}
                        >
                            <span className="mr-2 opacity-30 tracking-tighter">{">"}</span>
                            {line}
                        </div>
                    ))}
                    <div aria-hidden="true" className="inline-block w-2 h-4 bg-primary ml-1 animate-pulse motion-reduce:animate-none" />
                </div>
            </div>

            <div aria-hidden="true" className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] z-10" />
        </div>
    )
}
