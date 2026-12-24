import Link from "next/link";
import "katex/dist/katex.min.css";
import { asset } from "@/content/portfolio";
import type { ComponentProps } from "react";
import { articles } from "@/lib/articles";
import {
  Progress,
  CodeBlock,
  Figure,
  Diagram,
  Callout,
} from "./ArticleWidgets";
export const components = {
  a: ({ href, ...props }: ComponentProps<"a">) => (
    <a
      {...props}
      href={
        href?.startsWith("/") && !href.startsWith("//") ? asset(href) : href
      }
    />
  ),
  pre: CodeBlock,
  img: Figure,
  Figure,
  Diagram,
  Callout,
};
export function ArticlePage({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const i = articles.findIndex((a) => a.slug === slug),
    a = articles[i];
  const toc = (
    <nav aria-label="On this page">
      {a.headings.map((h) => (
        <a key={h.id} href={"#" + h.id}>
          {h.text}
        </a>
      ))}
    </nav>
  );
  return (
    <article className="inner">
      <Progress />
      <nav className="meta">
        <Link href="/">Home</Link> / <Link href="/writeups/">Writeups</Link>
      </nav>
      <h1>{a.title}</h1>
      <p>{a.description}</p>
      <small>
        {a.category} · {a.date} · {a.minutes} min read
      </small>
      <div className="tags">
        {a.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="articlelayout">
        {a.headings.length > 0 && (
          <details className="mobiletoc">
            <summary>On this page</summary>
            {toc}
          </details>
        )}
        <div className="prose">{children}</div>
        {a.headings.length > 0 && (
          <aside className="toc">
            <small>On this page</small>
            {toc}
          </aside>
        )}
      </div>
      <nav className="actions">
        {[articles[i + 1], articles[i - 1]].map(
          (n, j) =>
            n && (
              <Link key={n.slug} href={"/writeups/" + n.slug + "/"}>
                {j ? "Next" : "Previous"} · {n.title}
              </Link>
            ),
        )}
      </nav>
    </article>
  );
}
