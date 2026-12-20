import type { Metadata } from "next";

export const PARENT_URL = "https://astroboat.in/";
export const PUBLISHER_ID = `${PARENT_URL}#organization`;
export const SITE_URL = "https://space.astroboat.in";
export const SITE_NAME = "Astroboat";
export const SPACE_NAME = "Astroboat Space";
export const SPACE_TITLE = `${SPACE_NAME} | Astronomy, Sky Tools & Space Events`;
export const SPACE_DESCRIPTION = "Check tonight’s Moon phase, follow upcoming launches and asteroid flybys, and explore astronomy guides and images from space observatories.";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/astroboat-search-banner.png`;
export const DEFAULT_OG_IMAGE_SIZE = { width: 1536, height: 1024 };
export const RSS_ALTERNATES = { "application/rss+xml": `${SITE_URL}/feed.xml` };

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
};

export function pageMetadata({ title, description, path, image, imageAlt, noindex = false }: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = image ? absoluteUrl(image) : DEFAULT_OG_IMAGE;
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url, types: RSS_ALTERNATES },
    openGraph: {
      type: "website",
      siteName: SPACE_NAME,
      title: fullTitle,
      description,
      url,
      images: [{ url: imageUrl, ...(!image ? DEFAULT_OG_IMAGE_SIZE : {}), alt: imageAlt ?? title }]
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [imageUrl] },
    ...(noindex ? { robots: { index: false, follow: true } } : {})
  };
}

// JSON placed in a script tag must not allow an upstream title to terminate the tag.
export function safeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}
