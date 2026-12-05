"use client"

import { useState, useRef } from "react"
import { Check, Copy } from "lucide-react"

export function CopyCodeButton() {
    const [isCopied, setIsCopied] = useState(false)
    const buttonRef = useRef<HTMLButtonElement>(null)

    const handleCopy = async () => {
        const codeElement = buttonRef.current
            ?.closest("[data-code-block]")
            ?.querySelector("code")
        if (!codeElement) return

        const code = codeElement.textContent || ""

        try {
            await navigator.clipboard.writeText(code)
            setIsCopied(true)
            setTimeout(() => setIsCopied(false), 2000)
        } catch (err) {
            console.error("Failed to copy code", err)
        }
    }

    return (
        <button
            ref={buttonRef}
            type="button"
            onClick={handleCopy}
            className="inline-flex h-11 w-11 md:h-9 md:w-9 items-center justify-center rounded-md hover:bg-background transition-colors text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={isCopied ? "Copied code" : "Copy code"}
        >
            {isCopied ? (
                <Check className="w-4 h-4 text-primary" aria-hidden="true" />
            ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
            )}
        </button>
    )
}
