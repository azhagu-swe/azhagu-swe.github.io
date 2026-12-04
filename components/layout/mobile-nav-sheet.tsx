"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"
import { BrandIcon } from "@/components/icons"

interface MobileNavSheetProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function MobileNavSheet({ open, onOpenChange }: MobileNavSheetProps) {
    const pathname = usePathname()

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent side="left" className="pr-0 w-[280px]">
                <SheetHeader className="px-1 text-left">
                    <SheetTitle className="flex items-center gap-2 font-bold">
                        Azhagu.swe
                    </SheetTitle>
                    <SheetDescription className="text-xs text-muted-foreground">
                        Navigate through the portfolio sections.
                    </SheetDescription>
                </SheetHeader>
                <nav aria-label="Mobile drawer navigation" className="flex flex-col gap-2 mt-8 px-1">
                    {siteConfig.mainNav.map((item) => {
                        const isActive =
                            pathname === item.href ||
                            (item.href !== "/" && pathname.startsWith(`${item.href}/`))
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={isActive ? "page" : undefined}
                                onClick={() => onOpenChange(false)}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-3 rounded-lg transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                    isActive
                                        ? "bg-primary text-primary-foreground"
                                        : "hover:bg-primary/10 text-muted-foreground hover:text-primary"
                                )}
                            >
                                <BrandIcon icon={item.icon} className="w-5 h-5" />
                                {item.title}
                            </Link>
                        )
                    })}
                </nav>
            </SheetContent>
        </Sheet>
    )
}
