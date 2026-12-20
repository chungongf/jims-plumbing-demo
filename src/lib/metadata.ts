import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const OG_IMAGE = {
  url: `${SITE_URL}/images/og-preview.webp`,
  width: 1280,
  height: 720,
  alt: "Orlando home lawn and plumbing tools for the Jim's Plumbing & Irrigation demonstration site",
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const socialTitle = absoluteTitle
    ? title
    : `${title} | Jim's Plumbing & Irrigation`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `${SITE_URL}${path}`,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: `${SITE_URL}${path}`,
      siteName: "Jim's Plumbing & Irrigation",
      title: socialTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
