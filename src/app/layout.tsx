import "./style.css";
import "./editorial.css";
import Shell from "@/components/Shell";
import { profile, asset, links } from "@/content/portfolio";
import { metadataFor } from "@/lib/metadata";
export const metadata = metadataFor("Home", profile.intro, "/");
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script>{`try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="dark"?"dark":"light"}catch{}`}</script>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Portfolio writeups"
          href={asset("/feed.xml")}
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            jobTitle: profile.title,
            sameAs: [links.GitHub, links.LinkedIn],
          })}
        </script>
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
