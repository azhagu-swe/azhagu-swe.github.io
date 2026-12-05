"use client"

import { FormEvent, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle2, Mail } from "lucide-react"
import { CONTACT_DATA } from "@/lib/data"

interface ContactFormErrors {
    name?: string
    email?: string
    message?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ContactForm() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [message, setMessage] = useState("")
    const [errors, setErrors] = useState<ContactFormErrors>({})
    const [submitted, setSubmitted] = useState(false)

    const validate = (): ContactFormErrors => {
        const nextErrors: ContactFormErrors = {}
        if (!name.trim()) {
            nextErrors.name = "Please enter your name."
        }
        if (!email.trim() || !EMAIL_PATTERN.test(email.trim())) {
            nextErrors.email = "Please enter a valid email address."
        }
        if (!message.trim()) {
            nextErrors.message = "Please enter details about the role or opportunity."
        }
        return nextErrors
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const nextErrors = validate()
        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors)
            setSubmitted(false)
            return
        }

        setErrors({})
        const user = "azhagu.swe"
        const domain = "gmail.com"
        const trimmedName = name.trim()
        const trimmedEmail = email.trim()
        const trimmedMessage = message.trim()
        const subject = encodeURIComponent(`Role Inquiry from ${trimmedName}`)
        const body = encodeURIComponent(
            `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
        )

        // Open default email client
        window.location.href = `mailto:${user}@${domain}?subject=${subject}&body=${body}`
        setSubmitted(true)
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {CONTACT_DATA.form.nameLabel}
                </label>
                <Input
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    required
                    value={name}
                    onChange={(e) => {
                        setName(e.target.value)
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                />
                {errors.name && (
                    <p id="contact-name-error" role="alert" className="text-xs text-destructive">
                        {errors.name}
                    </p>
                )}
            </div>
            <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {CONTACT_DATA.form.emailLabel}
                </label>
                <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    required
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value)
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    suppressHydrationWarning
                />
                {errors.email && (
                    <p id="contact-email-error" role="alert" className="text-xs text-destructive">
                        {errors.email}
                    </p>
                )}
            </div>
            <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Role or Opportunity Details
                </label>
                <textarea
                    id="message"
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive"
                    placeholder="We're hiring for a Full-Stack / AI Engineer working on web apps, agent workflows, or Claude systems..."
                    required
                    name="message"
                    value={message}
                    onChange={(e) => {
                        setMessage(e.target.value)
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    suppressHydrationWarning
                />
                {errors.message && (
                    <p id="contact-message-error" role="alert" className="text-xs text-destructive">
                        {errors.message}
                    </p>
                )}
            </div>

            <Button
                type="submit"
                className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30"
            >
                <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
                Compose Email
            </Button>

            {submitted && (
                <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-2.5 rounded-lg border border-primary/25 bg-primary/10 p-3 text-xs text-foreground"
                >
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                        Your email client should open with your message pre-filled. You can also reach me directly at{" "}
                        <a href="mailto:azhagu.swe@gmail.com" className="font-medium text-primary underline underline-offset-2">
                            azhagu.swe@gmail.com
                        </a>
                        .
                    </p>
                </div>
            )}
        </form>
    )
}
