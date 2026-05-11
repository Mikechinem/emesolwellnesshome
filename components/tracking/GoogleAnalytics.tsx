import Script from "next/script";
import { trackingConfig } from "../../config/tracking";

export function GoogleAnalytics() {
  if (!trackingConfig.googleAnalyticsId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${trackingConfig.googleAnalyticsId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${trackingConfig.googleAnalyticsId}');
        `}
      </Script>
    </>
  );
}
