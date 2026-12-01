const host =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl = new URL(
  process.env.SITE_URL ||
    (host
      ? "https://" + host
      : "https://abhinav-engineering-portfolio.lilac-cod-1740.chatgpt.site"),
);
