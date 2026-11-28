'use client'

/**
 * Analytics utility for NCAI website.
 * Unified interface over Umami (cookieless; no GDPR consent banner required).
 * Calls are no-ops when NEXT_PUBLIC_UMAMI_WEBSITE_ID is unset, so analytics
 * stays disabled in environments without a configured site.
 */

export const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID

interface UmamiClient { track: (event?: string, data?: Record<string, unknown>) => void }

function umami(): UmamiClient | undefined {
    if (typeof window === 'undefined') return undefined
    return (window as unknown as { umami?: UmamiClient }).umami
}

// Track page views (Umami auto-tracks on load; this re-tracks on client-side nav)
export const pageview = (url: string) => {
    void url
    const u = umami()
    if (u) u.track()
}

// Track specific events
export const event = ({ action, category, label, value }: {
    action: string
    category: string
    label: string
    value?: number
}) => {
    const u = umami()
    if (u) {
        u.track(action, {
            event_category: category,
            event_label: label,
            ...(value !== undefined ? { value } : {}),
        })
    }
}

/**
 * Custom hook for tracking events
 */
export const useAnalytics = () => {
    return {
        trackEvent: event,
        trackPageView: pageview,
    }
}
