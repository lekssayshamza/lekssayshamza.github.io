"use client";
import { useEffect, useRef, useState } from "react";
import {
  profile,
  contactLinks,
  education,
  languages,
  projects,
  skills,
  experience,
  achievements,
  courses,
  asset,
} from "@/content/portfolio";
import { articles } from "@/lib/articles";
const files: Record<string, string> = {
  whoami: [profile.name, profile.title, profile.intro].join("\n"),
  about: [
    profile.school,
    profile.university,
    profile.location,
    ...education.map((x) => x.join(" · ")),
    languages.join(" / "),
    profile.availability,
  ]
    .filter(Boolean)
    .join("\n"),
  projects: projects
    .map((p) =>
      [
        p.name,
        p.description,
        p.tech.join(", "),
        p.note,
        p.status,
        p.repo || p.live,
      ]
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n\n"),
  skills: Object.entries(skills)
    .map(([n, s]) => n + " — " + s.join(", "))
    .join("\n"),
  experience: Object.values(experience)
    .map((x) => (Array.isArray(x) ? x.join(" · ") : x))
    .join("\n"),
  achievements: [
    "Training milestones",
    achievements.rank + " on TryHackMe · " + achievements.rooms + " rooms",
    achievements.labs + " PortSwigger labs",
    ...courses.map((c) => c.name + " · " + c.issuer),
  ].join("\n"),
  contact: Object.entries(contactLinks)
    .map(([n, url]) => n + " " + url)
    .join("\n"),
  writeups:
    articles
      .map((a) => a.title + " " + asset("/writeups/" + a.slug + "/"))
      .join("\n") || "No portfolio writeups published yet.",
};
const commands = [
  "help",
  ...Object.keys(files),
  "resume",
  "ls",
  "pwd",
  "cd",
  "cat",
  "clear",
  "history",
  "theme",
  "gui",
  "exit",
];
type Entry = { prompt: string; command: string; text: string };
function resolve(dir: string, target: string) {
  const parts =
    target.startsWith("/") || target.startsWith("~")
      ? []
      : dir.split("/").filter(Boolean);
  for (const part of target.split("/")) {
    if (part === "..") parts.pop();
    else if (part && !["~", "."].includes(part)) parts.push(part);
  }
  return parts.join("/");
}
export default function Terminal({
  exit,
  theme,
}: {
  exit: () => void;
  theme: (v?: boolean) => void;
}) {
  const [dir, setDir] = useState(""),
    [input, setInput] = useState(""),
    [output, setOutput] = useState<Entry[]>([]),
    [history, setHistory] = useState<string[]>([]),
    [cursor, setCursor] = useState(0);
  const field = useRef<HTMLInputElement>(null),
    log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    field.current?.focus();
  }, []);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [output]);
  const prompt = "visitor@lekssays:~" + (dir ? "/" + dir : "") + "$";
  function run() {
    const value = input.trim();
    if (!value) return;
    const [cmd, ...args] = value.toLowerCase().split(/\s+/),
      arg = args.join(" "),
      target = resolve(dir, arg);
    let text = "";
    const next = [...history, value];
    setHistory(next);
    setCursor(next.length);
    setInput("");
    if (!commands.includes(cmd))
      text = "Unknown command. Type help for available commands.";
    else if (Object.hasOwn(files, cmd)) text = files[cmd];
    else
      switch (cmd) {
        case "help":
          text =
            "Portfolio: " +
            Object.keys(files).join(", ") +
            "\nNavigation: ls [directory], cd <directory>, pwd, cat <file>\nShell: resume, history, clear, theme [light|dark], gui, exit\nUse Tab to complete and ↑ / ↓ for history.";
          break;
        case "clear":
          setOutput([]);
          return;
        case "history":
          text = next.map((v, i) => i + 1 + "  " + v).join("\n");
          break;
        case "gui":
        case "exit":
          exit();
          return;
        case "pwd":
          text = "/" + dir;
          break;
        case "ls":
          text = !target
            ? Object.keys(files)
                .map((s) => s + "/")
                .join("  ")
            : Object.hasOwn(files, target)
              ? "overview.txt"
              : "Directory unavailable.";
          break;
        case "cd":
          if (!arg || !target) setDir("");
          else if (Object.hasOwn(files, target)) setDir(target);
          else text = "Directory unavailable. Use ls to browse.";
          break;
        case "cat": {
          const key = target.replace(/\/overview\.txt$/, "");
          text = Object.hasOwn(files, key)
            ? files[key]
            : "File unavailable. Use ls to browse.";
          break;
        }
        case "theme":
          if (arg && !["light", "dark"].includes(arg))
            text = "Usage: theme [light|dark]";
          else {
            theme(arg ? arg === "light" : undefined);
            text = "Theme updated.";
          }
          break;
        case "resume":
          if (profile.resume)
            window.open(asset(profile.resume), "_blank", "noopener");
          text = profile.resume
            ? "Opening résumé."
            : "A résumé is not available yet.";
          break;
      }
    setOutput((prev) => [...prev, { prompt, command: value, text }]);
  }
  return (
    <section className="terminal">
      <div className="termhead">
        <span className="traffic" aria-hidden="true">
          ● ● ●
        </span>
        <h1>lekssays — portfolio shell</h1>
        <button onClick={exit}>Exit to site ↗</button>
      </div>
      <div className="termbanner">
        <strong>lekssays</strong>
        <div>
          {profile.title}
          <br />
          {profile.location}
        </div>
      </div>
      <p>
        Type <b>help</b> to explore. Use Tab to complete a command.
      </p>
      <div ref={log} className="log" role="log" aria-live="polite">
        {output.map((e, i) => (
          <div key={i}>
            <b>{e.prompt}</b> {e.command}
            <pre
              className={
                e.command.toLowerCase().startsWith("ls")
                  ? e.text.includes("/")
                    ? "dirs"
                    : "fileout"
                  : undefined
              }
            >
              {e.text
                .split(/(https?:\/\/[^\s]+|\/(?:[^\s]+\/)?writeups\/[^\s]+)/g)
                .map((x, j) =>
                  /^(https?:\/\/)[^\s]+$/.test(x) ||
                  articles.some(
                    (a) => asset("/writeups/" + a.slug + "/") === x,
                  ) ? (
                    <a
                      key={j}
                      href={x}
                      onClick={x.startsWith("/") ? exit : undefined}
                    >
                      {x}
                    </a>
                  ) : (
                    x
                  ),
                )}
            </pre>
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run();
        }}
      >
        <label htmlFor="shell-input">
          <strong>visitor@lekssays</strong> <b>~{dir && "/" + dir}</b> ❯
        </label>
        <span className="entryline" data-empty={!input}>
          <input
            id="shell-input"
            ref={field}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.ctrlKey && ["l", "u", "c"].includes(e.key)) {
                e.preventDefault();
                if (e.key === "l") setOutput([]);
                else setInput("");
                return;
              }
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                const i = Math.min(
                  history.length,
                  Math.max(0, cursor + (e.key === "ArrowUp" ? -1 : 1)),
                );
                setCursor(i);
                setInput(history[i] || "");
              }
              if (e.key === "Tab" && !e.shiftKey && input) {
                const parts = input.toLowerCase().split(/\s+/),
                  last = parts.pop() || "";
                const matches = (
                  parts.length
                    ? dir
                      ? ["overview.txt", ".."]
                      : Object.keys(files)
                    : commands
                ).filter((x) => x.startsWith(last));
                if (matches.length === 1 && matches[0] !== last) {
                  e.preventDefault();
                  setInput([...parts, matches[0]].join(" "));
                }
              }
            }}
          />
        </span>
      </form>
    </section>
  );
}
