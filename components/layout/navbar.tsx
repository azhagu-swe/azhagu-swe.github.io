"use client"

import Link from "next/link"
import dynamic from "next/dynamic"
import { useState } from "react"
import { Menu, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

const LazyMobileNavSheet = dynamic(
    () => import("@/components/layout/mobile-nav-sheet").then((mod) => mod.MobileNavSheet),
    { ssr: false }
)

interface NavbarProps {
    onToggleSidebar: () => void
    isSidebarOpen: boolean
}

export function Navbar({ onToggleSidebar: _onToggleSidebar, isSidebarOpen: _isSidebarOpen }: NavbarProps) {
    const [open, setOpen] = useState(false)
    const [hasOpenedMenu, setHasOpenedMenu] = useState(false)

    const handleOpenMenu = () => {
        setHasOpenedMenu(true)
        setOpen(true)
    }

    return (
        <header className="sticky top-0 z-40 w-full border-b border-primary/10 bg-background/80 backdrop-blur-md">
            <div className="container max-w-5xl mx-auto px-4 flex h-16 items-center justify-between">
                <div className="flex items-center gap-4">
                    {/* Mobile Hamburger — defers Radix Dialog JS until tapped */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden text-primary hover:bg-primary/10"
                        onClick={handleOpenMenu}
                        aria-label="Toggle Menu"
                    >
                        <Menu className="w-5 h-5" />
                        <span className="sr-only">Toggle Menu</span>
                    </Button>
                    {hasOpenedMenu && (
                        <LazyMobileNavSheet open={open} onOpenChange={setOpen} />
                    )}

                    <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
                        <span className="hidden lg:inline-block font-bold text-xl">Azhagu.swe</span>
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <Button
                        variant="outline"
                        size="sm"
                        className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-primary h-9 px-4 bg-muted/50 border-primary/20 hover:bg-primary/10 hover:border-primary/50"
                        onClick={() => document.dispatchEvent(new Event('open-command-menu'))}
                    >
                        <Search className="w-4 h-4" />
                        <span className="text-sm">Search...</span>
                        <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                            <span className="text-xs">⌘</span>K
                        </kbd>
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        aria-label="Search"
                        onClick={() => document.dispatchEvent(new Event('open-command-menu'))}
                    >
                        <Search className="w-5 h-5" />
                    </Button>
                </div>
            </div>
        </header>
    )
}
