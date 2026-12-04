import { cn } from "@/lib/utils"

interface EliteTextProps {
    text: string
    className?: string
    delay?: number
    as?: "h1" | "h2" | "h3" | "span"
}

/**
 * Renders display headings synchronously at full opacity so mobile LCP is never
 * blocked by per-character hydration or blur animations.
 */
export function EliteText({ text, className, as: Tag = "span" }: EliteTextProps) {
    return (
        <Tag className={cn("inline-block", className)}>
            {text}
        </Tag>
    )
}
