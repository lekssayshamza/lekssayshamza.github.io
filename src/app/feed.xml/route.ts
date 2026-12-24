import { articles } from "@/lib/articles";
import { site, profile } from "@/content/portfolio";
export const dynamic = "force-static";
const xml = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
export function GET() {
  const root = site || "";
  const items = articles
    .map((a) => {
      const url = xml(root + "/writeups/" + a.slug + "/");
      return (
        "<item><title>" +
        xml(a.title) +
        "</title><description>" +
        xml(a.description) +
        "</description><link>" +
        url +
        '</link><guid isPermaLink="' +
        Boolean(site) +
        '">' +
        url +
        "</guid><pubDate>" +
        new Date(a.date + "T00:00:00Z").toUTCString() +
        "</pubDate></item>"
      );
    })
    .join("");
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>' +
      xml(profile.name) +
      " · Writeups</title><link>" +
      xml(root + "/writeups/") +
      "</link><description>Selected technical articles</description>" +
      items +
      "</channel></rss>",
    { headers: { "Content-Type": "application/rss+xml" } },
  );
}
