"use client"

import { useEffect, useState } from "react"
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

/**
 * Defers ambient visual effects and PWA install/boot overlays until after
 * initial paint so they never contend with critical LCP hydration work.
 */
export function DeferredOverlays() {
    const [ready, setReady] = useState(false)

    useEffect(() => {
        if (typeof window.requestIdleCallback === "function") {
            const id = window.requestIdleCallback(() => setReady(true), { timeout: 250 })
            return () => window.cancelIdleCallback(id)
        }
        const timer = window.setTimeout(() => setReady(true), 150)
        return () => window.clearTimeout(timer)
    }, [])

    if (!ready) return null

    return (
        <>
            <CRTFlicker />
            <SystemBoot />
            <InstallPrompt />
        </>
    )
}
