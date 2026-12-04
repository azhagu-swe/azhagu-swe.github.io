"use client"

import { BottomNav } from "@/components/layout/bottom-nav"
import { Sidebar } from "@/components/layout/sidebar"
import { Navbar } from "@/components/layout/navbar"
import { useSidebar } from "@/hooks/use-sidebar"
import { ScrollToTopFab } from "@/components/ui/scroll-to-top-fab"
import { useEffect, useRef } from "react"
import { MouseGlow } from "@/components/ui/mouse-glow"
import { useMatrixSound } from "@/hooks/use-matrix-sound"

export function MainLayout({ children, footer }: { children: React.ReactNode, footer: React.ReactNode }) {
    const { isOpen, toggle, setOpen, isMobile } = useSidebar()
    const mainRef = useRef<HTMLElement>(null)
    const { playSound } = useMatrixSound()

    useEffect(() => {
        const container = mainRef.current
        if (!container) return

        const onPointerOver = (e: MouseEvent) => {
            const card = (e.target as HTMLElement | null)?.closest("[data-matrix-card]")
            if (!card) return
            if (e.relatedTarget instanceof Node && card.contains(e.relatedTarget)) return
            if (card.getAttribute("data-matrix-card") === "hover") {
                playSound("hover")
            }
        }

        const onClick = (e: MouseEvent) => {
            const card = (e.target as HTMLElement | null)?.closest("[data-matrix-card]")
            if (card) playSound("click")
        }

        container.addEventListener("mouseover", onPointerOver)
        container.addEventListener("click", onClick)
        return () => {
            container.removeEventListener("mouseover", onPointerOver)
            container.removeEventListener("click", onClick)
        }
    }, [playSound])

    return (
        <div className="flex h-screen overflow-hidden bg-background text-foreground transition-colors duration-300 p-2.5 gap-2.5 print:p-0 print:h-auto print:overflow-visible print:block">
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-background focus:text-foreground focus:top-4 focus:left-4 rounded-md border border-primary">
                Skip to Main Content
            </a>
            <MouseGlow />
            {/* Desktop Sidebar (Left) */}
            <Sidebar isOpen={isOpen} isMobile={isMobile} onClose={() => setOpen(false)} className="rounded-xl shadow-sm border border-border/50 print:hidden" />

            {/* Content Column (Right) */}
            <div className="flex flex-col flex-1 overflow-hidden relative transition-all duration-300 gap-2.5 rounded-xl print:overflow-visible print:h-auto print:block">

                {/* Main Content Area */}
                <main
                    id="main-content"
                    ref={mainRef}
                    className="flex-1 overflow-y-auto overflow-x-hidden relative flex flex-col w-full scroll-smooth rounded-xl border border-border/50 bg-card/30 shadow-sm gap-16 print:overflow-visible print:h-auto print:block print:border-none print:shadow-none print:bg-transparent"
                >
                    <div className="sticky top-0 z-40 w-full">
                        <Navbar onToggleSidebar={toggle} isSidebarOpen={isOpen} />
                    </div>

                    <div className="flex-1 w-full">
                        {children}
                    </div>

                    <div className="shrink-0 z-10 relative">
                        {footer}
                    </div>
                </main>

                {/* Mobile Bottom Nav - Persistent */}
                <div className="lg:hidden sticky bottom-0 z-30">

                    <BottomNav />
                </div>
            </div>

            {/* Global Scroll-to-Top FAB */}
            <ScrollToTopFab scrollContainerRef={mainRef} />
        </div>
    )
}
