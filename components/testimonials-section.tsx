import { Quote, User } from "lucide-react"
import { SOCIAL_PROOF_DATA } from "@/lib/data"

export function TestimonialsSection() {
    const { testimonials } = SOCIAL_PROOF_DATA

    if (!testimonials || testimonials.length === 0) return null

    return (
        <section className="py-8">
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                        <Quote className="w-5 h-5 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold">What People Say</h2>
                        <p className="text-sm text-muted-foreground">Feedback from colleagues and collaborators</p>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    {testimonials.map((testimonial, idx) => (
                        <div key={idx} className="group relative">
                            <div className="testimonial-glow p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm transition-all duration-300 hover:bg-card/70 hover:border-primary/30">
                                <Quote className="w-8 h-8 text-primary/20 mb-3" />

                                <p className="text-foreground/90 leading-relaxed mb-4 italic">
                                    &ldquo;{testimonial.quote}&rdquo;
                                </p>

                                <div className="flex items-center gap-3 pt-4 border-t border-border/30">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
                                        <User className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">{testimonial.author}</p>
                                        <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                                    </div>
                                </div>

                                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/5 to-transparent rounded-2xl pointer-events-none" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
