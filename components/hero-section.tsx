import Image from "next/image"
import Link from "next/link"
import { ArrowRight, FileText, FolderOpen } from "lucide-react"
import { HERO_DATA, SOCIAL_PROOF_DATA } from "@/lib/data"
import { EliteText } from "@/components/ui/elite-text"
import { BrandIcon } from "@/components/icons"

export function HeroSection() {
    const { name, title, tagline, description, images, availability, stack } = HERO_DATA

    return (
        <section className="flex flex-col gap-8" aria-label="Introduction">
            {/* Availability Banner */}
            <div className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-sm font-medium text-primary">
                    {availability?.message} • {availability?.period}
                </span>
            </div>

            {/* Main Hero Content */}
            <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
                {/* Text Content */}
                <div className="flex-1 flex flex-col gap-5">
                    <div className="space-y-2">
                        <p className="text-sm font-semibold tracking-wider uppercase text-primary">
                            {title}
                        </p>
                        <div className="overflow-hidden">
                            <EliteText
                                as="h1"
                                text={tagline || `Hey, I'm ${name}.`}
                                className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground"
                            />
                        </div>
                    </div>

                    <p className="text-lg md:text-xl text-muted-foreground font-medium leading-relaxed max-w-2xl">
                        {description}
                    </p>

                    <div className="flex flex-wrap gap-2.5 my-2" aria-label="Core technical stack">
                        {stack.map((tech) => (
                            <span
                                key={tech}
                                className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-mono font-medium bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/25 text-foreground"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap items-center gap-4 pt-4">
                        <Link
                            href="/contact"
                            className="group relative inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-8 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-[1.02] active:scale-[0.98] motion-reduce:hover:scale-100 motion-reduce:active:scale-100 hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 overflow-hidden"
                        >
                            <span className="relative z-10">Hire Me for Your Next Project</span>
                            <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" aria-hidden="true" />
                            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent/50 to-primary bg-[length:200%_100%] animate-[shimmer_2s_infinite] motion-reduce:animate-none" />
                        </Link>
                        <Link
                            href="/projects"
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-primary/40 bg-background/50 px-8 text-base font-semibold shadow-sm backdrop-blur-sm transition-all hover:scale-[1.02] motion-reduce:hover:scale-100 hover:bg-primary/10 hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                            <FolderOpen className="w-4 h-4" aria-hidden="true" />
                            View My Work
                        </Link>
                        <Link
                            href="/resume"
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card/50 px-6 text-sm font-medium text-foreground transition-all hover:bg-card hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                            <FileText className="w-4 h-4" aria-hidden="true" />
                            {HERO_DATA.buttons.resume}
                        </Link>
                    </div>
                </div>

                {/* Profile Image — immediately visible for optimal mobile LCP */}
                <div className="px-6 py-4 overflow-hidden sm:overflow-visible max-w-full">
                    <div className="relative group">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/40 via-accent/30 to-primary/40 blur-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-500 motion-reduce:transition-none" />

                        <div className="relative w-56 h-56 md:w-80 md:h-80 shrink-0 overflow-hidden rounded-full border-4 border-primary/60 shadow-2xl shadow-primary/30 transition-all duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100 motion-reduce:transition-none group-hover:shadow-primary/50 group-hover:border-primary">
                            <Image
                                src={images.profile}
                                alt={name}
                                fill
                                priority
                                fetchPriority="high"
                                className="object-cover object-top transition-all duration-500 group-hover:scale-110 motion-reduce:group-hover:scale-100 motion-reduce:transition-none"
                                sizes="(max-width: 768px) 224px, 320px"
                            />

                            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-full w-full bg-gradient-to-b from-transparent via-primary/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 animate-scan motion-reduce:animate-none" style={{ backgroundSize: '100% 200%' }} />

                            <div aria-hidden="true" className="absolute inset-0 opacity-10 pointer-events-none" style={{
                                backgroundImage: 'linear-gradient(transparent 50%, rgba(0, 0, 0, 0.5) 50%)',
                                backgroundSize: '100% 4px'
                            }} />
                        </div>

                        <div aria-hidden="true" className="absolute -inset-4 rounded-full border-2 border-primary/30 border-t-primary/70 w-[calc(100%+32px)] h-[calc(100%+32px)] animate-[spin_8s_linear_infinite] motion-reduce:animate-none" />
                        <div aria-hidden="true" className="absolute -inset-8 rounded-full border border-primary/15 border-b-primary/50 w-[calc(100%+64px)] h-[calc(100%+64px)] animate-[spin_12s_linear_infinite_reverse] motion-reduce:animate-none" />

                        <div className="absolute -bottom-2 -right-2 md:bottom-4 md:right-0 px-4 py-2 rounded-xl bg-card border-2 border-primary/50 shadow-lg backdrop-blur-sm">
                            <span className="text-xs font-bold text-primary tracking-tight">Full-Stack Developer @ INFOSYS</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Social Proof Banner */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-6 border-t border-border/30">
                {SOCIAL_PROOF_DATA.proofBanner.map((proof, idx) => (
                    <div
                        key={idx}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary/5 to-transparent border border-primary/10"
                    >
                        <BrandIcon icon={proof.icon} className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium text-foreground">{proof.text}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}
