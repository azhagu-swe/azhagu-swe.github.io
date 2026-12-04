import type { Metadata } from "next";
import { Inter } from "next/font/google";
import dynamic from "next/dynamic";
import { CRTFlicker } from "@/components/ui/crt-flicker";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { MainLayout } from "@/components/layout/main-layout";
import { FaviconManager } from "@/components/favicon-manager";
import { Footer } from "@/components/layout/footer";
import { PwaRegister } from "@/components/pwa-register";
import { CommandMenuLoader } from "@/components/command-menu-loader";
import { getAllPosts, getAllProjects } from "@/lib/mdx";

const SystemBoot = dynamic(() =>
  import("@/components/ui/system-boot").then((mod) => mod.SystemBoot)
);

const InstallPrompt = dynamic(() =>
  import("@/components/pwa/install-prompt").then((mod) => mod.InstallPrompt)
);

const inter = Inter({ subsets: ["latin"], display: 'swap' });

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Alagappan P",
  url: "https://azhagu-swe.github.io",
  image: "https://azhagu-swe.github.io/image/profile.webp",
  jobTitle: "High-Performance System Architect",
  worksFor: {
    "@type": "Organization",
    name: "Infosys",
  },
  knowsAbout: [
    "Java",
    "Spring Boot",
    "Microservices",
    "Redis",
    "PostgreSQL",
    "Next.js",
    "TypeScript",
    "Distributed Systems",
  ],
  sameAs: [
    "https://github.com/azhagu-swe",
    "https://www.linkedin.com/in/azhagu-swe/",
    "https://twitter.com/azhagu_swe"
  ],
  description: "High-Performance System Architect specializing in scalable microservices, Redis caching, and distributed systems."
};

export const metadata: Metadata = {
  metadataBase: new URL("https://azhagu-swe.github.io"),
  title: "Alagappan P | High-Performance System Architect",
  description: "High-Performance System Architect specializing in scalable microservices. Reduced API latency by 40% • Built systems serving 1M+ devices.",
  icons: {
    icon: [
      { media: '(prefers-color-scheme: light)', url: '/favicon/light/favicon.ico', href: '/favicon/light/favicon.ico' },
      { media: '(prefers-color-scheme: dark)', url: '/favicon/dark/favicon.ico', href: '/favicon/dark/favicon.ico' },
    ],
  },
  openGraph: {
    title: "Alagappan P | High-Performance System Architect",
    description: "High-Performance System Architect — 40% API Latency Reduction • 1M+ Devices Powered • 3+ Years Experience",
    url: "https://azhagu-swe.github.io",
    siteName: "Alagappan P Portfolio",
    images: [
      {
        url: "/image/portfolio.webp",
        width: 1200,
        height: 630,
        alt: "Alagappan P — High-Performance System Architect",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alagappan P | High-Performance System Architect",
    description: "Full-Stack Java Developer — 40% API Latency Reduction • 1M+ Devices Powered",
    images: ["/image/portfolio.webp"],
    creator: "@azhagu_swe",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [posts, projects] = await Promise.all([
    getAllPosts("blog"),
    getAllProjects(),
  ]);

  const searchPosts = posts.map((p) => ({
    slug: p.slug,
    frontmatter: { title: p.frontmatter.title },
  }));

  const searchProjects = projects.map((p) => ({
    slug: p.slugAsParams,
    frontmatter: { title: p.title },
  }));

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://giscus.app; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://giscus.app; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https: https://github.com https://avatars.githubusercontent.com; connect-src 'self' https://api.github.com https://api.iconify.design https://giscus.app; frame-src 'self' https://giscus.app;"
        />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body className={inter.className}>
        <CRTFlicker />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          themes={["light", "dark", "abyss", "paper"]}
        >
          <SystemBoot />
          <FaviconManager />
          <CommandMenuLoader posts={searchPosts} projects={searchProjects} />
          <MainLayout footer={<Footer />}>{children}</MainLayout>
          <PwaRegister />
          <InstallPrompt />
        </ThemeProvider>
      </body>
    </html>
  );
}
