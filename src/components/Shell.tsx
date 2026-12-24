"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Command } from "cmdk";
import { Title, Description } from "@radix-ui/react-dialog";
import { MotionConfig, motion } from "motion/react";
import {
  Terminal,
  Menu,
  Search,
  Sun,
  Moon,
  ChevronDown,
  X,
  ArrowUpRight,
  FileText,
} from "lucide-react";
import {
  destinations,
  route,
  profile,
  projects,
  skills,
  links,
  asset,
} from "@/content/portfolio";
import { articles } from "@/lib/articles";
const CLI = dynamic(() => import("./Terminal"), { ssr: false });
const main = ["Home", "About", "Projects", "Writeups"];
export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname(),
    router = useRouter();
  const [cli, setCli] = useState(false),
    [light, setLight] = useState(false),
    [menu, setMenu] = useState(false),
    [palette, setPalette] = useState(false);
  const navRef = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  function mode(v: boolean) {
    setCli(v);
    try {
      localStorage.setItem("interface", v ? "cli" : "gui");
    } catch {}
    setMenu(false);
  }
  function theme(v = !light) {
    setLight(v);
    document.documentElement.dataset.theme = v ? "light" : "dark";
    try {
      localStorage.setItem("theme", v ? "light" : "dark");
    } catch {}
  }
  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
    try {
      setCli(localStorage.getItem("interface") === "cli");
    } catch {}
  }, []);
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenu(false);
        setPalette((p) => !p);
      }
      if (e.key === "Escape" && menu) {
        setMenu(false);
        trigger.current?.focus();
      }
    };
    const out = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMenu(false);
    };
    window.addEventListener("keydown", fn);
    window.addEventListener("pointerdown", out);
    return () => {
      window.removeEventListener("keydown", fn);
      window.removeEventListener("pointerdown", out);
    };
  }, [menu]);
  function go(url: string) {
    mode(false);
    router.push(url);
    setPalette(false);
  }
  const nav = (s: string) => (
    <Link
      key={s}
      className={main.includes(s) ? "topdest" : undefined}
      aria-current={
        !cli && (s === "Home" ? path === "/" : path.startsWith(route(s)))
          ? "page"
          : undefined
      }
      href={route(s)}
      onClick={() => mode(false)}
    >
      {s}
    </Link>
  );
  return (
    <MotionConfig reducedMotion="user">
      <a href="#content" className="skip">
        Skip to content
      </a>
      {!cli && (
        <header>
          <div className="headwrap">
            <Link
              href="/"
              onClick={() => mode(false)}
              className="wordmark"
              aria-label="lekssays, home"
            >
              lekssays<em>.</em>
            </Link>
            <div className="navgroup" ref={navRef}>
              <nav className="mainnav" aria-label="Main">
                {main.map(nav)}
              </nav>
              <button
                ref={trigger}
                className={
                  "more " +
                  (!cli &&
                  !main.some((s) =>
                    s === "Home" ? path === "/" : path.startsWith(route(s)),
                  )
                    ? "current"
                    : "")
                }
                aria-expanded={menu}
                aria-label="More destinations"
                onClick={() => setMenu(!menu)}
              >
                <span>
                  More <ChevronDown size={13} />
                </span>
                <Menu className="hamb" />
              </button>
              {menu && (
                <nav aria-label="More destinations" className="drop">
                  {destinations.map(nav)}
                </nav>
              )}
            </div>
            <div className="tools">
              <button
                className="searchbtn"
                onClick={() => setPalette(true)}
                aria-label="Search portfolio"
              >
                <Search size={16} />
                <kbd>⌘ K</kbd>
              </button>
              <button aria-label="Toggle color theme" onClick={() => theme()}>
                {light ? <Moon size={17} /> : <Sun size={17} />}
              </button>
              <button className="clibtn" onClick={() => mode(!cli)}>
                <Terminal size={15} />
                {cli ? "GUI" : "CLI"}
              </button>
            </div>
          </div>
        </header>
      )}
      <main id="content" tabIndex={-1} className={cli ? "consolewrap" : "wrap"}>
        <motion.div
          key={cli ? "cli" : path}
          initial={{ y: 3 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.18 }}
        >
          {cli ? <CLI exit={() => mode(false)} theme={theme} /> : children}
        </motion.div>
      </main>
      {!cli && (
        <footer className="wrap">
          <b>
            lekssays<em>.</em>
          </b>
          <span>{profile.name} · Morocco</span>
          <a href={links.GitHub}>
            GitHub <ArrowUpRight size={13} />
          </a>
          <a href={links.LinkedIn}>
            LinkedIn <ArrowUpRight size={13} />
          </a>
        </footer>
      )}
      <Command.Dialog
        open={palette}
        onOpenChange={setPalette}
        label="Search portfolio"
      >
        <Title className="sr-only">Search portfolio</Title>
        <Description className="sr-only">
          Find destinations, projects, articles and actions.
        </Description>
        <div className="palinput">
          <Search />
          <Command.Input placeholder="Search the portfolio…" autoFocus />
          <button aria-label="Close search" onClick={() => setPalette(false)}>
            <X />
          </button>
        </div>
        <Command.List>
          <Command.Empty>No results found.</Command.Empty>
          <Command.Group heading="Destinations">
            {destinations.map((s) => (
              <Command.Item key={s} onSelect={() => go(route(s))}>
                <FileText />
                {s}
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading="Portfolio">
            {[
              ...projects.map((p) => [
                p.name,
                "/projects/#" + p.art,
                p.tech.join(" "),
              ]),
              ...articles.map((a) => [
                a.title,
                "/writeups/" + a.slug + "/",
                a.category,
              ]),
              ...Object.keys(skills).map((s) => [s, "/skills/", "skills"]),
              ["OVIVIA", "/experience/", "internship"],
              ["Education", "/about/", "university"],
              ["TryHackMe and PortSwigger", "/achievements/", "training"],
            ].map(([n, url, keywords]) => (
              <Command.Item
                key={n}
                value={n + " " + keywords}
                onSelect={() => go(url)}
              >
                {n}
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading="Actions">
            <Command.Item
              onSelect={() => {
                theme();
                setPalette(false);
              }}
            >
              Toggle theme
            </Command.Item>
            <Command.Item
              onSelect={() => {
                mode(!cli);
                setPalette(false);
              }}
            >
              Switch to {cli ? "GUI" : "CLI"}
            </Command.Item>
            {profile.resume && (
              <Command.Item
                onSelect={() => location.assign(asset(profile.resume!))}
              >
                Open résumé
              </Command.Item>
            )}
          </Command.Group>
        </Command.List>
      </Command.Dialog>
    </MotionConfig>
  );
}
