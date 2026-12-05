import { CONTACT_DATA, HERO_DATA } from "@/lib/data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Handshake, Mail, Rocket, Zap } from "lucide-react"
import { BrandIcon } from "@/components/icons"
import { Metadata } from "next"
import Link from "next/link"
import { EliteText } from "@/components/ui/elite-text"
import { MatrixWrapper } from "@/components/ui/matrix-wrapper"
import { ContactForm } from "@/components/contact-form"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
    title: "Contact",
    description: "Get in touch with Alagappan P for Full-Stack Software Engineer and AI Engineer roles covering web applications, AI agent development, and Claude architecture.",
    path: "/contact",
})

export default function ContactPage() {
    const availability = HERO_DATA.availability

    return (
        <div className="container px-4 py-10 max-w-4xl mx-auto min-h-[80vh] flex flex-col justify-center">

            {/* Scarcity Banner - Psychology: Limited availability signals high demand */}
            <div className="mb-8 p-4 rounded-xl bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 flex items-center justify-center gap-3">
                <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
                    <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                </span>
                <span className="text-sm font-medium">
                    <Rocket className="w-4 h-4 text-primary inline mr-1.5 -mt-0.5" aria-hidden="true" />
                    <span className="text-primary font-semibold">{availability?.message}</span> • {availability?.period} — selective to ensure every team gets my full attention
                </span>
            </div>

            <div className="grid gap-10 lg:grid-cols-2">
                {/* Contact Info & Socials */}
                <div className="space-y-8">
                    <div>
                        <EliteText
                            as="h1"
                            text="Let's Build Intelligent, Scalable Systems"
                            className="font-heading text-3xl font-bold tracking-tight lg:text-4xl mb-4 block"
                            delay={0.1}
                        />
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            I&apos;m open to Full-Stack Software Engineer and AI Engineer roles—building production Java/Next.js applications, multi-agent workflows, and Claude-powered architectures.
                        </p>

                        {/* Response Time Badge - Psychology: Reduces anxiety, builds trust */}
                        <div className="flex items-center gap-3 mt-4">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30">
                                <span className="relative flex h-2 w-2" aria-hidden="true">
                                    <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                <span className="text-sm font-medium text-primary inline-flex items-center gap-1.5">
                                    <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
                                    Usually responds within 24 hours
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Core Engineering Focus - Role-focused */}
                    <div className="p-5 rounded-xl bg-card/50 border border-border/50 space-y-4">
                        <h3 className="font-semibold flex items-center gap-2">
                            <Handshake className="w-5 h-5 text-primary" aria-hidden="true" />
                            Core Engineering Focus
                        </h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-start gap-3">
                                <span className="p-1 rounded bg-primary/10 text-primary shrink-0">
                                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                                </span>
                                <div>
                                    <span className="font-medium">Full-Stack Applications</span>
                                    <span className="text-muted-foreground">: Java, Spring Boot, PostgreSQL/Redis &amp; Next.js/TypeScript</span>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="p-1 rounded bg-primary/10 text-primary shrink-0">
                                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                                </span>
                                <div>
                                    <span className="font-medium">Agent Development</span>
                                    <span className="text-muted-foreground">: Autonomous tool-using agents, orchestration &amp; eval pipelines</span>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="p-1 rounded bg-primary/10 text-primary shrink-0">
                                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                                </span>
                                <div>
                                    <span className="font-medium">Claude Architecture</span>
                                    <span className="text-muted-foreground">: Context engineering, MCP servers &amp; production AI systems</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {CONTACT_DATA.socialLinks.slice(0, 4).map((link) => (
                            <Link key={link.platform} href={link.link} target="_blank" rel="noopener noreferrer" className="group">
                                <MatrixWrapper className="h-full rounded-xl">
                                    <Card className="bg-card/50 border-border/50 hover:border-primary/50 transition-colors h-full">
                                        <CardContent className="p-4 flex items-center gap-4">
                                            <div className="p-2 rounded-md bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                                <BrandIcon icon={link.icon} className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-sm">{link.platform}</p>
                                                <p className="text-xs text-muted-foreground truncate max-w-[140px]">{link.username}</p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </MatrixWrapper>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Contact Form with Enhanced CTA */}
                <MatrixWrapper className="rounded-xl h-fit">
                    <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Mail className="w-5 h-5 text-primary" />
                                Reach Out About a Role
                            </CardTitle>
                            <CardDescription>
                                Hiring for a Full-Stack or AI Engineer role? Share the team, tech stack, or interview details.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ContactForm />
                        </CardContent>
                    </Card>
                </MatrixWrapper>
            </div>
        </div>
    )
}
