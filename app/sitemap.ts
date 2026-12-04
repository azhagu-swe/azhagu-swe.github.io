import type { MetadataRoute } from "next";
import { getAllPosts, getAllProjects } from "@/lib/mdx";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

function toValidDate(value: string | undefined, fallback: Date): Date {
    if (!value) return fallback;
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [posts, projects, tutorials] = await Promise.all([
        getAllPosts("blog"),
        getAllProjects(),
        getAllPosts("tutorials"),
    ]);

    const contentRoutes: MetadataRoute.Sitemap = [
        ...posts.map((post) => ({
            url: `${SITE_URL}/blog/${post.slug}`,
            lastModified: toValidDate(post.frontmatter.date, new Date("2025-12-19")),
            changeFrequency: "monthly" as const,
            priority: 0.7,
        })),
        ...projects.map((project) => ({
            url: `${SITE_URL}/projects/${project.slugAsParams}`,
            lastModified: toValidDate(project.date, new Date("2024-12-01")),
            changeFrequency: "monthly" as const,
            priority: 0.75,
        })),
        ...tutorials.map((tutorial) => ({
            url: `${SITE_URL}/tutorials/${tutorial.slug}`,
            lastModified: toValidDate(tutorial.frontmatter.date, new Date("2025-08-15")),
            changeFrequency: "monthly" as const,
            priority: 0.7,
        })),
    ];

    const latestTimestamp = contentRoutes.reduce((max, entry) => {
        const time = entry.lastModified instanceof Date ? entry.lastModified.getTime() : 0;
        return Math.max(max, time);
    }, new Date("2026-02-12").getTime());

    const latestContentDate = new Date(latestTimestamp);

    const staticRoutes: MetadataRoute.Sitemap = [
        "",
        "/projects",
        "/blog",
        "/about",
        "/contact",
        "/tutorials",
        "/privacy",
        "/resume",
        "/guestbook",
    ].map((route) => ({
        url: `${SITE_URL}${route}`,
        lastModified: latestContentDate,
        changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
        priority: route === "" ? 1 : 0.8,
    }));

    return [...staticRoutes, ...contentRoutes];
}
