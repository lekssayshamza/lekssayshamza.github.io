"use client";
import Link from "next/link";
import { useState } from "react";
import { articles } from "@/lib/articles";
import { links } from "@/content/portfolio";
export default function ArticleList() {
  const [q, search] = useState(""),
    [cat, category] = useState("All categories");
  if (!articles.length)
    return (
      <div className="empty">
        <h2>No portfolio writeups published yet.</h2>
        <p>My existing TryHackMe notes are available on GitHub.</p>
        <a href={links["TryHackMe writeups"]}>
          Browse the writeup repository ↗
        </a>
      </div>
    );
  const list = articles.filter(
    (a) =>
      (cat === "All categories" || cat === a.category) &&
      [a.title, a.description, ...a.tags]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <>
      <div className="filters">
        <input
          aria-label="Search writeups"
          placeholder="Search writeups…"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Article category"
          value={cat}
          onChange={(e) => category(e.target.value)}
        >
          {["All categories", ...new Set(articles.map((a) => a.category))].map(
            (x) => (
              <option key={x}>{x}</option>
            ),
          )}
        </select>
      </div>
      {list.map((a) => (
        <article className="row" key={a.slug}>
          <small>
            {a.category} · {a.date} · {a.minutes} min read
          </small>
          <h2>
            <Link href={"/writeups/" + a.slug + "/"}>{a.title}</Link>
          </h2>
          <p>{a.description}</p>
          <div className="tags">
            {a.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </article>
      ))}
      {!list.length && <p>No matching writeups.</p>}
    </>
  );
}
