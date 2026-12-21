function socialUrl(value: string | undefined, allowedHosts: string[]) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    return url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      !url.port &&
      allowedHosts.includes(host) &&
      url.pathname !== "/"
      ? url.href
      : undefined;
  } catch {
    return undefined;
  }
}

export const socialLinks = [
  {
    id: "facebook",
    label: "Facebook",
    url: socialUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL, [
      "facebook.com",
      "m.facebook.com",
    ]),
  },
  {
    id: "instagram",
    label: "Instagram",
    url: socialUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL, ["instagram.com"]),
  },
  {
    id: "tiktok",
    label: "TikTok",
    url: socialUrl(process.env.NEXT_PUBLIC_TIKTOK_URL, ["tiktok.com"]),
  },
  {
    id: "x",
    label: "X (Twitter)",
    url: socialUrl(process.env.NEXT_PUBLIC_X_URL, ["x.com", "twitter.com"]),
  },
  {
    id: "youtube",
    label: "YouTube",
    url: socialUrl(process.env.NEXT_PUBLIC_YOUTUBE_URL, ["youtube.com"]),
  },
] as const;
