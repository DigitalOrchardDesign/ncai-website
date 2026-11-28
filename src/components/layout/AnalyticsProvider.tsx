'use client'

import { useEffect } from 'react'
import { usePathname } from '@/i18n'
import Script from 'next/script'
import { UMAMI_WEBSITE_ID, pageview } from '@/lib/analytics'

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()

    useEffect(() => {
        if (pathname) {
            pageview(pathname)
        }
    }, [pathname])

    return (
        <>
            {process.env.NODE_ENV === 'production' && UMAMI_WEBSITE_ID && (
                /* Umami analytics — cookieless, no GDPR consent banner required. Production only. */
                <Script
                    src="https://cloud.umami.is/script.js"
                    data-website-id={UMAMI_WEBSITE_ID}
                    strategy="afterInteractive"
                />
            )}
            {children}
        </>
    )
}
