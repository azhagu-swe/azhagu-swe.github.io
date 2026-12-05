"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"

export function MDXImage({
    src,
    alt,
    className,
    width,
    height,
    ...props
}: React.ImgHTMLAttributes<HTMLImageElement>) {
    const parsedWidth = typeof width === "number" ? width : Number(width) || 1200
    const parsedHeight = typeof height === "number" ? height : Number(height) || 675

    return (
        <figure className="my-8 rounded-lg overflow-hidden border border-border shadow-lg bg-muted/20">
            <Image
                src={(src as string) || ""}
                alt={alt || "Blog Image"}
                width={parsedWidth}
                height={parsedHeight}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 800px"
                className={cn("w-full h-auto object-cover", className)}
                {...props}
            />
            {alt && (
                <figcaption className="px-3 py-2 text-xs text-center text-muted-foreground bg-card/80 border-t border-border/50">
                    {alt}
                </figcaption>
            )}
        </figure>
    )
}
