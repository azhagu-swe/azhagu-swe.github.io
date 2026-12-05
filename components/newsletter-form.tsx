"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { CheckCircle2, Mail, Rss, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function NewsletterForm() {
    const [email, setEmail] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const trimmedEmail = email.trim()
        if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
            setError("Please enter a valid email address.")
            return
        }

        setError(null)
        const body = encodeURIComponent(
            `Please subscribe me to the newsletter.\n\nEmail: ${trimmedEmail}`
        )
        window.location.href = `mailto:azhagu.swe@gmail.com?subject=Newsletter%20Subscription&body=${body}`
        setSubmitted(true)
        setEmail("")
    }

    return (
        <div className="w-full max-w-sm">
            {submitted ? (
                <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 text-primary bg-primary/10 p-4 rounded-xl border border-primary/20"
                >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1.5">
                        <p className="font-semibold text-sm">Subscription request ready</p>
                        <p className="text-xs text-foreground/90">
                            Your email client has been opened to confirm your subscription, or follow updates directly via RSS.
                        </p>
                        <Link
                            href="/rss.xml"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                        >
                            <Rss className="w-3.5 h-3.5" aria-hidden="true" />
                            Subscribe via RSS
                        </Link>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
                    <div className="space-y-1">
                        <h3 className="font-semibold text-sm">Join the Newsletter</h3>
                        <p className="text-xs text-muted-foreground">
                            Get insights on Engineering, AI, and High-Performance Web.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <label htmlFor="newsletter-email" className="sr-only">
                                Email address
                            </label>
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                            <Input
                                id="newsletter-email"
                                type="email"
                                placeholder="Enter your email"
                                className="pl-9 bg-background/50 border-input focus:border-primary/50 transition-colors"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value)
                                    if (error) setError(null)
                                }}
                                aria-invalid={Boolean(error)}
                                aria-describedby={error ? "newsletter-email-error" : undefined}
                                required
                                suppressHydrationWarning
                            />
                        </div>
                        <Button
                            type="submit"
                            aria-label="Subscribe to newsletter"
                            className="bg-primary text-primary-foreground hover:bg-primary/90 shrink-0"
                        >
                            <Send className="w-4 h-4" aria-hidden="true" />
                        </Button>
                    </div>
                    {error && (
                        <p id="newsletter-email-error" role="alert" className="text-xs text-destructive">
                            {error}
                        </p>
                    )}
                </form>
            )}
        </div>
    )
}
