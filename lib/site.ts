const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-actual-project.vercel.app";

export const siteUrl = new URL(new URL(configuredSiteUrl).origin);
