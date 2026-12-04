import { SKILLS_DATA } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export function ResumeSkillMatrix() {
    return (
        <div className="grid gap-6 md:grid-cols-2">
            {SKILLS_DATA.map((category, index) => (
                <div
                    key={index}
                    className="p-4 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm print:!opacity-100 print:!translate-y-0 print:break-inside-avoid print:border-black"
                >
                    <h3 className="text-lg font-semibold mb-4 text-primary flex items-center gap-2">
                        {category.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {category.skills.split(", ").map((skill) => (
                            <Badge
                                key={skill}
                                variant="outline"
                                className="bg-background/50 hover:bg-primary/10 hover:border-primary/50 transition-colors cursor-default"
                            >
                                {skill}
                            </Badge>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
