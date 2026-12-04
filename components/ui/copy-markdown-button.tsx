"use client"

import { useState } from "react"
import { Icon } from "@iconify/react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CopyMarkdownButtonProps {
    markdown: string
    label?: string
    className?: string
}

export function CopyMarkdownButton({
    markdown,
    label = "Copy as Markdown",
    className,
}: CopyMarkdownButtonProps) {
    const [copied, setCopied] = useState(false)

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(markdown)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (err) {
            console.error("Failed to copy markdown", err)
        }
    }

    return (
        <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className={cn(
                "gap-2 border-border/50 bg-card/40 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 backdrop-blur-sm transition-colors print:hidden",
                className
            )}
            aria-label={copied ? "Copied markdown to clipboard" : label}
        >
            <Icon
                icon={copied ? "lucide:check" : "lucide:file-text"}
                className={cn("w-4 h-4", copied && "text-primary")}
            />
            <span>{copied ? "Copied Markdown" : label}</span>
        </Button>
    )
}
