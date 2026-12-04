import { Calendar } from "lucide-react";
import { EXPERIENCE_DATA } from "@/lib/data";
import { SafeHighlight } from "@/lib/safe-highlight";

export function ResumeTimeline() {
    return (
        <div className="relative border-l-2 border-primary/20 ml-3 space-y-12">
            {EXPERIENCE_DATA.roles.map((role, index) => (
                <div
                    key={index}
                    className="pl-8 relative group print:!opacity-100 print:!translate-x-0 print:!block print:break-inside-avoid"
                >
                    {/* Timeline Dot */}
                    <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-background border-2 border-primary group-hover:bg-primary transition-colors" />

                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
                        <div>
                            <h3 className="text-xl font-bold leading-none">{role.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-lg font-semibold text-primary">{role.company}</span>
                                <span className="h-1 w-1 rounded-full bg-muted-foreground" />
                                <span className="text-sm text-muted-foreground">{role.location}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full border border-border/50">
                            <Calendar className="w-3.5 h-3.5" />
                            {role.duration}
                        </div>
                    </div>

                    <ul className="list-disc list-outside ml-4 mt-4 space-y-2 text-muted-foreground/90">
                        {role.responsibilities.map((resp, i) => (
                            <li key={i}><SafeHighlight text={resp} /></li>
                        ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 mt-4">
                        {role.techStack.map((tech) => (
                            <span
                                key={tech}
                                className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
