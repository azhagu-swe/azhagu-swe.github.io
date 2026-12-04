import { Metadata } from "next"
import { Guestbook } from "@/components/guestbook"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
    title: "Guestbook",
    description: "Leave a message, ask a question, or say hi to Alagappan P.",
    path: "/guestbook",
})

export default function GuestbookPage() {
    return (
        <div className="container py-24 min-h-[80vh] flex items-center justify-center">
            <Guestbook />
        </div>
    )
}
