"use client"

import { useState } from "react"
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function NewsletterForm() {
    const [email, setEmail] = useState("")
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!email) return

        setStatus("loading")

        setTimeout(() => {
            setStatus("success")
            setEmail("")
        }, 1500)
    }

    return (
        <div className="w-full max-w-sm">
            {status === "success" ? (
                <div
                    role="status"
                    aria-live="polite"
                    className="flex items-center gap-2 text-primary bg-primary/10 p-4 rounded-xl border border-primary/20"
                >
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <div>
                        <p className="font-semibold text-sm">Welcome aboard! 🚀</p>
                        <p className="text-xs opacity-90">You&apos;ve successfully joined the network.</p>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <div className="space-y-1">
                        <h3 className="font-semibold text-sm">Join the Newsletter</h3>
                        <p className="text-xs text-muted-foreground">
                            Get insights on Engineering, AI, and High-Performance Web.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                            <Input
                                type="email"
                                aria-label="Email address"
                                placeholder="Enter your email"
                                className="pl-9 bg-background/50 border-input focus:border-primary/50 transition-colors"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={status === "loading"}
                                required
                                suppressHydrationWarning
                            />
                        </div>
                        <Button
                            type="submit"
                            disabled={status === "loading"}
                            aria-label="Subscribe to newsletter"
                            className="bg-primary text-primary-foreground hover:bg-primary/90 shrink-0"
                        >
                            {status === "loading" ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <Send className="w-4 h-4" />
                            )}
                        </Button>
                    </div>
                </form>
            )}
        </div>
    )
}
