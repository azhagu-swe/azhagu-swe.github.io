import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/mdx";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

function toValidDate(value: string | undefined, fallback: Date): Date {
    if (!value) return fallback;
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const projects = await getAllProjects();

    const contentRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
        url: `${SITE_URL}/projects/${project.slugAsParams}`,
        lastModified: toValidDate(project.date, new Date("2024-12-01")),
        changeFrequency: "monthly" as const,
        priority: 0.75,
    }));

    const latestTimestamp = contentRoutes.reduce((max, entry) => {
        const time = entry.lastModified instanceof Date ? entry.lastModified.getTime() : 0;
        return Math.max(max, time);
    }, new Date("2026-02-12").getTime());

    const latestContentDate = new Date(latestTimestamp);

    const staticRoutes: MetadataRoute.Sitemap = [
        "",
        "/about",
        "/projects",
        "/resume",
        "/guestbook",
        "/contact",
        "/privacy",
    ].map((route) => ({
        url: `${SITE_URL}${route}`,
        lastModified: latestContentDate,
        changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
        priority: route === "" ? 1 : 0.8,
    }));

    return [...staticRoutes, ...contentRoutes];
}
