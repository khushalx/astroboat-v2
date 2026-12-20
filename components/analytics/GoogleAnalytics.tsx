"use client";

import Script from "next/script";

export function GoogleAnalytics({ id = process.env.NEXT_PUBLIC_GA_ID ?? "G-TW7TT5F1PL" }: { id?: string }) {
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;

  return (
    <>
      <Script id="astroboat-google-tag" src={`https://www.googletagmanager.com/gtm.js?id=${id}`} strategy="afterInteractive" />
      <Script id="astroboat-ga" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());`}
      </Script>
    </>
  );
}
