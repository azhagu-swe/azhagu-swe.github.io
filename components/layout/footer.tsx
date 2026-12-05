import Link from "next/link"
import { Heart } from "lucide-react"
import { BrandIcon } from "@/components/icons"
import { siteConfig } from "@/config/site"
import { SOCIAL_LINKS } from "@/lib/data"

import { NewsletterForm } from "@/components/newsletter-form"

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="w-full border-t border-border/50 bg-card/30 backdrop-blur-sm">
            <div className="container max-w-7xl mx-auto px-4 py-8 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                            <span className="text-primary">Azhagu.swe</span>
                        </Link>
                        <p className="text-muted-foreground text-sm max-w-xs">
                            Building the future of web with modern aesthetics and robust engineering.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-sm tracking-widest uppercase text-muted-foreground">Navigate</h3>
                        <nav aria-label="Footer navigation" className="flex flex-col gap-1">
                            {siteConfig.mainNav.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-sm font-medium min-h-11 inline-flex items-center md:min-h-0 md:py-1.5 rounded-sm hover:text-primary transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    {item.title}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Socials & CTA */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-sm tracking-widest uppercase text-muted-foreground">Connect</h3>
                        <div className="flex flex-wrap gap-3">
                            {SOCIAL_LINKS.map((link) => (
                                <Link
                                    key={link.platform}
                                    href={link.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-full bg-secondary/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    aria-label={`${link.platform} (opens in new tab)`}
                                >
                                    <BrandIcon icon={link.icon} className="w-5 h-5" />
                                </Link>
                            ))}
                        </div>
                        <div className="flex flex-col gap-2 pt-2">
                            <Link href="/contact" className="inline-flex h-10 items-center justify-center rounded-md bg-secondary/50 px-4 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                Let&apos;s Connect
                            </Link>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-4">
                        <NewsletterForm />
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground font-mono">
                    <p className="flex flex-wrap items-center justify-center md:justify-start">
                        <span>&copy; {currentYear} {siteConfig.name}. All rights reserved.</span>
                        <span className="mx-2 text-border">|</span>
                        <Link href="/privacy" className="min-h-11 inline-flex items-center md:min-h-0 md:py-1.5 rounded-sm hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Privacy Policy</Link>
                    </p>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1">
                            Designed & Built with <Heart className="w-3.5 h-3.5 text-primary inline" aria-hidden="true" />
                        </span>
                        <span className="hidden md:inline text-border">|</span>
                        <span className="font-semibold text-primary/80 hover:text-primary transition-colors">
                            Owned by azhagu-swe
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
