const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sathiya-green.vercel.app";

export const siteUrl = new URL(configuredSiteUrl);