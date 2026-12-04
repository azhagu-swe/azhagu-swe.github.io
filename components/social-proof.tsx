import { BrandIcon } from "@/components/icons"

// Achievement Highlights - Server Component (0 client JS)
export function AchievementHighlights() {
    const highlights = [
        {
            stat: "40%",
            label: "API Latency Reduced",
            description: "Redis caching strategy",
            icon: "lucide:zap",
        },
        {
            stat: "1M+",
            label: "Devices Powered",
            description: "Geohash proximity engine",
            icon: "lucide:cpu",
        },
        {
            stat: "15%",
            label: "Accuracy Improvement",
            description: "Location-based targeting",
            icon: "lucide:target",
        },
        {
            stat: "#2",
            label: "National College",
            description: "Debugging competition",
            icon: "lucide:trophy",
        },
    ]

    return (
        <section className="py-8">
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                        <BrandIcon icon="lucide:star" className="w-5 h-5 text-yellow-500" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold">Proven Results</h3>
                        <p className="text-sm text-muted-foreground">Measurable impact I&apos;ve delivered</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {highlights.map((item, idx) => (
                        <div
                            key={idx}
                            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-yellow-500/5 to-amber-500/5 border border-yellow-500/20 p-5 hover:border-yellow-500/40 transition-all duration-300"
                        >
                            <div className="mb-3 p-2 inline-flex rounded-lg bg-yellow-500/10">
                                <BrandIcon icon={item.icon} className="w-5 h-5 text-yellow-500" />
                            </div>

                            <div className="power-stat mb-1">{item.stat}</div>

                            <p className="font-semibold text-sm text-foreground">{item.label}</p>
                            <p className="text-xs text-muted-foreground mt-1">{item.description}</p>

                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-tl from-yellow-500/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
