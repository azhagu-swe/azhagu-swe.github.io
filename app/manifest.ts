
import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Alagappan P Portfolio',
        short_name: 'Portfolio',
        description: 'Full-Stack Java Developer Portfolio - Azhagu SWE',
        start_url: '/',
        display: 'standalone',
        background_color: '#000A05',
        theme_color: '#000A05',
        icons: [
            {
                src: '/android-chrome-192x192.png',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/android-chrome-512x512.png',
                sizes: '512x512',
                type: 'image/png',
            },
        ],
    }
}
