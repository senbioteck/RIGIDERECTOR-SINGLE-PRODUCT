"use client";

interface AnalyticsEvent {
  event: string;
  category: string;
  label?: string;
  value?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent({ event, category, label, value }: AnalyticsEvent) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", event, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
}

export function trackPageView(url: string, title: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "page_view", {
      page_location: url,
      page_title: title,
    });
  }
}

export function useAnalytics() {
  const trackCTA = (ctaName: string, location: string) => {
    trackEvent({
      event: "cta_click",
      category: "engagement",
      label: `${ctaName} - ${location}`,
    });
  };

  const trackSectionView = (sectionName: string) => {
    trackEvent({
      event: "section_view",
      category: "engagement",
      label: sectionName,
    });
  };

  const trackFAQExpand = (question: string) => {
    trackEvent({
      event: "faq_expand",
      category: "engagement",
      label: question,
    });
  };

  const trackPricingView = () => {
    trackEvent({
      event: "pricing_view",
      category: "conversion",
    });
  };

  const trackOrderClick = (packageName: string) => {
    trackEvent({
      event: "order_click",
      category: "conversion",
      label: packageName,
    });
  };

  return {
    trackCTA,
    trackSectionView,
    trackFAQExpand,
    trackPricingView,
    trackOrderClick,
  };
}

export const GA4_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA4_ID || "G-XXXXXXXXXX";

export function GA4Script() {
  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA4_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}
