import type { Metadata } from "next";
import { ResumeView } from "@/components/resume/resume-view";
import {
    BASE_URLS,
    CONTACT_DATA,
    EXPERIENCE_DATA,
    HERO_DATA,
    SKILLS_DATA,
} from "@/lib/data";
import resumeJson from "@/content/resume.json";

export const metadata: Metadata = {
    title: "Resume | Alagappan P",
    description:
        "Interactive resume and technical blueprint of Alagappan P — Java Full Stack Developer specializing in Java, Spring Boot, Redis, and Next.js.",
};

function buildResumeMarkdown(): string {
    const stripHtml = (s: string) => s.replace(/<[^>]+>/g, "");
    const lines: string[] = [
        `# ${HERO_DATA.name}`,
        `**${HERO_DATA.title}** | ${resumeJson.personalInfo.location}`,
        "",
        HERO_DATA.description,
        "",
        "## Links",
        ...CONTACT_DATA.socialLinks.map(
            (link) => `- **${link.platform}:** ${link.link}`
        ),
        "",
        "## Professional Experience",
    ];

    for (const role of EXPERIENCE_DATA.roles) {
        lines.push(`### ${role.title} — ${role.company}`);
        lines.push(`*${role.duration} | ${role.location}*`);
        lines.push("");
        for (const resp of role.responsibilities) {
            lines.push(`- ${stripHtml(resp)}`);
        }
        lines.push(`- **Tech Stack:** ${role.techStack.join(", ")}`);
        lines.push("");
    }

    lines.push("## Technical Skills");
    for (const cat of SKILLS_DATA) {
        lines.push(`- **${cat.title}:** ${cat.skills}`);
    }
    lines.push("");

    if (resumeJson.education?.length) {
        lines.push("## Education");
        for (const edu of resumeJson.education) {
            lines.push(
                `- **${edu.degree}** — ${edu.institution} (${edu.duration}, ${edu.percentage})`
            );
        }
        lines.push("");
    }

    if (resumeJson.achievements?.length) {
        lines.push("## Achievements & Certifications");
        for (const item of resumeJson.achievements) {
            lines.push(`- ${item}`);
        }
    }

    return lines.join("\n");
}

export default function ResumePage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: HERO_DATA.name,
        jobTitle: "Associate Consultant (Java Full Stack Developer)",
        url: `${BASE_URLS.PORTFOLIO}/resume`,
        worksFor: {
            "@type": "Organization",
            name: "Infosys",
        },
        knowsAbout: SKILLS_DATA.flatMap((cat) =>
            cat.skills.split(",").map((s) => s.trim())
        ),
        sameAs: CONTACT_DATA.socialLinks
            .filter((s) => s.link.startsWith("https://"))
            .map((s) => s.link),
        description: HERO_DATA.description,
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ResumeView markdown={buildResumeMarkdown()} />
        </>
    );
}
