import { cn } from "@/lib/utils"
import { MatrixWrapper } from "@/components/ui/matrix-wrapper"
import { BrandIcon } from "@/components/icons"

interface StatsCardProps {
    title: string
    value: string | number
    icon: string
    trend?: string
    trendUp?: boolean
    description?: string
    delay?: number
}

export function StatsCard({ title, value, icon, trend, trendUp, description }: StatsCardProps) {
    return (
        <div>
            <MatrixWrapper className="h-full rounded-2xl border border-border/50 bg-card/80 p-6 transition-all hover:bg-card hover:shadow-lg hover:shadow-primary/10">
                <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.14)_0%,transparent_70%)] opacity-80 transition-opacity group-hover:opacity-100" />

                <div className="relative z-10 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <div className="rounded-full bg-primary/10 p-3 text-primary">
                            <BrandIcon icon={icon} className="h-6 w-6" />
                        </div>
                        {trend && (
                            <div className={cn(
                                "flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-background/80 border border-border",
                                trendUp ? "text-primary" : "text-destructive"
                            )}>
                                <BrandIcon icon={trendUp ? "lucide:trending-up" : "lucide:trending-down"} className="h-3 w-3" />
                                <span>{trend}</span>
                            </div>
                        )}
                    </div>

                    <div className="space-y-1">
                        <p className="text-3xl font-bold tracking-tight text-foreground">{value}</p>
                        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
                    </div>

                    {description && (
                        <p className="text-xs text-muted-foreground">{description}</p>
                    )}
                </div>
            </MatrixWrapper>
        </div>
    )
}
