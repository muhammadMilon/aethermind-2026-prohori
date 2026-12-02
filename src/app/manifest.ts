import type { MetadataRoute } from "next";

// Static web app manifest, generated at build time.
// share_target lets the installed app appear in Android's share sheet:
// a user long-presses an SMS → Share → Prohori, and /scan opens with the
// text prefilled. No READ_SMS permission, no inbox access.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Prohori — scam shield",
    short_name: "Prohori",
    description: "Checks Banglish scam SMS and explains the verdict in Bangla.",
    lang: "bn",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F0EEE8",
    theme_color: "#0C3B38",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
    share_target: {
      action: "/scan",
      method: "GET",
      params: { title: "title", text: "text", url: "url" },
    },
  };
}
