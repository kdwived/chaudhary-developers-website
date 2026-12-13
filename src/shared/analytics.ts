const GOOGLE_ANALYTICS_ID = 'G-L10ZLCWCF2';

type AnalyticsWindow = Window & {
  dataLayer?: unknown[][];
  gtag?: (...args: unknown[]) => void;
};

export function injectGoogleAnalytics(): void {
  if (typeof document === 'undefined') return;

  const existingScript = document.querySelector(
    `script[src*="googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}"]`
  );
  if (existingScript) return;

  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
  analyticsWindow.gtag = (...args: unknown[]) => {
    analyticsWindow.dataLayer?.push(args);
  };

  analyticsWindow.gtag('js', new Date());
  analyticsWindow.gtag('config', GOOGLE_ANALYTICS_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`;
  document.head.appendChild(script);
}
