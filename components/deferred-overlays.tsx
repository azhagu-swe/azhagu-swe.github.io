"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import dynamic from "next/dynamic"

const SystemBoot = dynamic(
    () => import("@/components/ui/system-boot").then((mod) => mod.SystemBoot),
    { ssr: false }
)

const InstallPrompt = dynamic(
    () => import("@/components/pwa/install-prompt").then((mod) => mod.InstallPrompt),
    { ssr: false }
)

const CRTFlicker = dynamic(
    () => import("@/components/ui/crt-flicker").then((mod) => mod.CRTFlicker),
    { ssr: false }
)

const DESKTOP_QUERY = "(min-width: 1024px)"

function subscribeDesktop(callback: () => void) {
    const mql = window.matchMedia(DESKTOP_QUERY)
    mql.addEventListener("change", callback)
    return () => mql.removeEventListener("change", callback)
}

function getIsDesktop() {
    return window.matchMedia(DESKTOP_QUERY).matches
}

/**
 * Defers ambient visual effects and PWA install/boot overlays until after
 * window load + idle (or first user interaction) so they never contend with
 * critical LCP hydration work.
 */
export function DeferredOverlays() {
    const [ready, setReady] = useState(false)
    const isDesktop = useSyncExternalStore(subscribeDesktop, getIsDesktop, () => false)

    useEffect(() => {
        let cancelled = false
        let idleId: number | null = null
        let fallbackTimer: number | null = null

        function cleanup() {
            window.removeEventListener("load", scheduleIdle)
            window.removeEventListener("pointerdown", activate)
            window.removeEventListener("keydown", activate)
            if (idleId !== null && typeof window.cancelIdleCallback === "function") {
                window.cancelIdleCallback(idleId)
                idleId = null
            }
            if (fallbackTimer !== null) {
                window.clearTimeout(fallbackTimer)
                fallbackTimer = null
            }
        }

        function activate() {
            if (cancelled) return
            cancelled = true
            cleanup()
            setReady(true)
        }

        function scheduleIdle() {
            if (cancelled) return
            if (typeof window.requestIdleCallback === "function") {
                idleId = window.requestIdleCallback(activate, { timeout: 2000 })
            } else {
                fallbackTimer = window.setTimeout(activate, 1500)
            }
        }

        window.addEventListener("pointerdown", activate, { once: true, passive: true })
        window.addEventListener("keydown", activate, { once: true, passive: true })

        if (document.readyState === "complete") {
            scheduleIdle()
        } else {
            window.addEventListener("load", scheduleIdle, { once: true })
        }

        return () => {
            cancelled = true
            cleanup()
        }
    }, [])

    if (!ready) return null

    return (
        <>
            {isDesktop && <CRTFlicker />}
            <SystemBoot />
            <InstallPrompt />
        </>
    )
}
