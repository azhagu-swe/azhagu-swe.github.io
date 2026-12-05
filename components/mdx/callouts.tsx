import { cn } from "@/lib/utils"
import { Info, Zap } from "lucide-react"

interface CalloutProps {
    children: React.ReactNode
    className?: string
    title?: string
}

export function TLDR({ children, className, title = "TL;DR" }: CalloutProps) {
    return (
        <div className={cn("my-6 p-6 rounded-2xl border border-primary/25 bg-primary/5 backdrop-blur-sm shadow-sm", className)}>
            <div className="flex items-center gap-2 mb-2 text-primary font-bold tracking-tight">
                <Zap className="w-5 h-5" aria-hidden="true" />
                <span>{title}</span>
            </div>
            <div className="text-foreground/90 prose-p:my-0 prose-p:leading-relaxed">
                {children}
            </div>
        </div>
    )
}

export function Note({ children, className, title = "Note" }: CalloutProps) {
    return (
        <div className={cn("my-6 p-6 rounded-2xl border border-info/25 bg-info/5 backdrop-blur-sm shadow-sm", className)}>
            <div className="flex items-center gap-2 mb-2 text-info font-bold tracking-tight">
                <Info className="w-5 h-5" aria-hidden="true" />
                <span>{title}</span>
            </div>
            <div className="text-foreground/90 prose-p:my-0 prose-p:leading-relaxed">
                {children}
            </div>
        </div>
    )
}
