import { cn } from "@/lib/utils"
import { CopyCodeButton } from "@/components/mdx/copy-code-button"

export function Pre({ children, className, ...props }: React.HTMLAttributes<HTMLPreElement>) {
    return (
        <div data-code-block="" className="relative my-6 group rounded-lg border border-border bg-card/50 overflow-hidden">
            {/* Mac-style header */}
            <div className="flex items-center justify-between px-4 py-2 bg-muted/50 border-b border-border/50">
                <div className="flex items-center gap-2" aria-hidden="true">
                    <div className="w-3 h-3 rounded-full bg-destructive/70" />
                    <div className="w-3 h-3 rounded-full bg-warning/70" />
                    <div className="w-3 h-3 rounded-full bg-primary/70" />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 text-xs font-mono text-muted-foreground">
                    terminal
                </div>
                <CopyCodeButton />
            </div>

            {/* Code Content */}
            <div className="p-0 overflow-x-auto">
                <pre
                    className={cn(
                        "p-4 overflow-x-auto mb-0 bg-transparent rounded-none",
                        className
                    )}
                    {...props}
                >
                    {children}
                </pre>
            </div>
        </div>
    )
}
