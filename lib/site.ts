const defaultSiteUrl = "https://imicrons-website-git-main-shinnydhinesh-gmailcoms-projects.vercel.app";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || defaultSiteUrl).replace(/\/$/, "");
