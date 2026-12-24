"use client";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type ComponentProps,
} from "react";
import { asset } from "@/content/portfolio";
export function Progress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (ref.current)
        ref.current.style.transform =
          "scaleX(" + Math.min(1, max > 0 ? scrollY / max : 1) + ")";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div aria-hidden className="readingprogress" ref={ref} />;
}
export function CodeBlock(props: ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null),
    [status, setStatus] = useState("Copy");
  return (
    <div className="codewrap">
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(ref.current?.textContent || "");
            setStatus("Copied");
          } catch {
            setStatus("Copy unavailable");
          }
          setTimeout(() => setStatus("Copy"), 1500);
        }}
      >
        {status}
      </button>
      <pre {...props} ref={ref} />
    </div>
  );
}
export function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const url = src.startsWith("/") ? asset(src) : src;
  return (
    <span className="articlefigure">
      <button
        aria-label={"Enlarge image: " + alt}
        onClick={() => ref.current?.showModal()}
      >
        <img src={url} alt={alt} />
      </button>
      {caption && <span>{caption}</span>}
      <dialog ref={ref} aria-label={alt}>
        <button onClick={() => ref.current?.close()}>Close image</button>
        <img src={url} alt={alt} />
      </dialog>
    </span>
  );
}
export function Diagram({ source }: { source: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const escape = (s: string) =>
    s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const doc = `<html lang="en"><body style="background:#191c1f;color:#e6e8eb"><pre class="mermaid">${escape(source)}</pre><script src="${asset("/diagrams/mermaid.min.js")}"></script><script>mermaid.initialize({startOnLoad:false,securityLevel:'strict',theme:'dark'});mermaid.run().then(()=>parent.postMessage({diagramHeight:document.body.scrollHeight},'*'))</script></body></html>`;
  useEffect(() => {
    const resize = (e: MessageEvent) => {
      if (
        ref.current &&
        e.source === ref.current.contentWindow &&
        typeof e.data?.diagramHeight === "number"
      )
        ref.current.height = String(Math.min(3000, e.data.diagramHeight + 20));
    };
    window.addEventListener("message", resize);
    return () => window.removeEventListener("message", resize);
  }, []);
  return (
    <iframe
      ref={ref}
      loading="lazy"
      title="Technical diagram"
      sandbox="allow-scripts"
      width="100%"
      srcDoc={doc}
    />
  );
}
export function Callout({ children }: { children: ReactNode }) {
  return <aside className="callout">{children}</aside>;
}
