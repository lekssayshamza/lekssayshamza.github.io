"use client";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { asset, projects, type Project } from "@/content/portfolio";
export function ProjectCard({
  p,
  compact = false,
}: {
  p: Project;
  compact?: boolean;
}) {
  return (
    <article className={"project " + (compact ? "compact" : "")} id={p.art}>
      {p.screenshot && (
        <img src={asset(p.screenshot)} alt={p.name + " preview"} />
      )}
      <div className="projectbody">
        <small>{p.category}</small>
        <h3>
          <a href={p.repo || p.live}>
            {p.name}
            <ArrowUpRight size={17} />
          </a>
        </h3>
        <p>{p.description}</p>
        <div className="materials">
          {p.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {!compact && (
          <>
            <p className="meta">{p.status}</p>
            {p.note && <p>{p.note}</p>}
            <div className="actions">
              {p.repo && <a href={p.repo}>Repository ↗</a>}
              {p.live && <a href={p.live}>Project link ↗</a>}
            </div>
          </>
        )}
      </div>
    </article>
  );
}
export function ProjectCollection() {
  const [q, setQ] = useState(""),
    [c, setC] = useState("All categories");
  const list = projects.filter(
    (p) =>
      (p.category === c || c === "All categories") &&
      [p.name, p.category, p.description, ...p.tech]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <>
      <div className="filters">
        <label>
          <Search size={17} />
          <input
            aria-label="Search projects"
            placeholder="Search projects…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <select
          aria-label="Project category"
          value={c}
          onChange={(e) => setC(e.target.value)}
        >
          {["All categories", ...new Set(projects.map((p) => p.category))].map(
            (x) => (
              <option key={x}>{x}</option>
            ),
          )}
        </select>
      </div>
      <div className="grid2">
        {list.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>
      {!list.length && <p role="status">No projects match your search.</p>}
    </>
  );
}
