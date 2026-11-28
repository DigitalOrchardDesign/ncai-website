'use client'

import Script from 'next/script'

/**
 * On-page review tool (Hypothesis) — free, open-source web annotation.
 * Used for content/QA review on the password-protected staging site.
 * Gated on NEXT_PUBLIC_HYPOTHESIS_ENABLED so it never ships to production
 * unless explicitly turned on.
 */
export function HypothesisProvider({ children }: { children: React.ReactNode }) {
    const enabled = process.env.NEXT_PUBLIC_HYPOTHESIS_ENABLED === 'true'

    return (
        <>
            {enabled && (
                <Script
                    src="https://hypothes.is/embed.js"
                    strategy="afterInteractive"
                    async
                />
            )}
            {children}
        </>
    )
}