// Compile only explicitly published local articles. Generated pages are disposable.
import fs from "node:fs/promises";
import path from "node:path";
import { compile } from "@mdx-js/mdx";
import matter from "gray-matter";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import highlight from "@shikijs/rehype";
import Slugger from "github-slugger";
const input = "src/content/writeups",
  output = "src/app/(published)/writeups";
await fs.rm(output, { recursive: true, force: true });
await fs.rm("public/diagrams/mermaid.min.js", { force: true });
const articles = [];
function walk(node, cb) {
  cb(node);
  node.children?.forEach((child) => walk(child, cb));
}
function textOf(node) {
  return node.value ?? node.children?.map(textOf).join("") ?? "";
}
for (const file of (await fs.readdir(input)).filter((f) =>
  f.endsWith(".mdx"),
)) {
  const { data, content } = matter(
    await fs.readFile(path.join(input, file), "utf8"),
  );
  if (data.published !== true) continue;
  const slug = file.slice(0, -4);
  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
    ["title", "description", "category"].some(
      (k) => typeof data[k] !== "string" || !data[k].trim(),
    ) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
    !Array.isArray(data.tags) ||
    data.tags.some((t) => typeof t !== "string")
  )
    throw Error("Invalid article metadata in " + file);
  const date = new Date(data.date + "T00:00:00Z");
  if (date.toISOString().slice(0, 10) !== data.date)
    throw Error("Invalid article date");
  const headings = [],
    slugger = new Slugger();
  let hasMermaid = false;
  const diagram = () => (tree) =>
    walk(tree, (node) => {
      if (node.type === "code" && node.lang === "mermaid") {
        hasMermaid = true;
        Object.assign(node, {
          type: "mdxJsxFlowElement",
          name: "Diagram",
          attributes: [
            { type: "mdxJsxAttribute", name: "source", value: node.value },
          ],
          children: [],
        });
      }
    });
  const anchors = () => (tree) =>
    walk(tree, (node) => {
      if (node.type === "element" && /^h[2-6]$/.test(node.tagName)) {
        const text = textOf(node),
          id = slugger.slug(text);
        node.properties.id = id;
        if (["h2", "h3"].includes(node.tagName)) headings.push({ id, text });
        node.children.push({
          type: "element",
          tagName: "a",
          properties: {
            href: "#" + id,
            className: ["anchor"],
            "aria-label": "Link to " + text,
          },
          children: [{ type: "text", value: "#" }],
        });
      }
    });
  const compiled = await compile(content, {
    remarkPlugins: [remarkGfm, remarkMath, diagram],
    rehypePlugins: [
      rehypeKatex,
      anchors,
      [highlight, { theme: "github-dark" }],
    ],
  });
  const dest = path.join(output, slug);
  await fs.mkdir(dest, { recursive: true });
  await fs.writeFile(dest + "/body.js", String(compiled));
  await fs.writeFile(
    dest + "/body.d.ts",
    "import type {components} from '@/components/Article';export default function Body(props:{components:typeof components}): import('react').ReactElement;",
  );
  await fs.writeFile(
    dest + "/page.tsx",
    `import Body from './body';import {ArticlePage,components} from '@/components/Article';import {metadataFor} from '@/lib/metadata';export const metadata=metadataFor(${JSON.stringify(data.title)},${JSON.stringify(data.description)},'/writeups/${slug}/');export default function Page(){return <ArticlePage slug="${slug}"><Body components={components}/></ArticlePage>}`,
  );
  if (hasMermaid) {
    await fs.mkdir("public/diagrams", { recursive: true });
    await fs.copyFile(
      "node_modules/mermaid/dist/mermaid.min.js",
      "public/diagrams/mermaid.min.js",
    );
  }
  articles.push({
    slug,
    title: data.title,
    description: data.description,
    category: data.category,
    date: data.date,
    tags: data.tags,
    minutes: Math.max(1, Math.ceil(content.split(/\s+/).length / 200)),
    headings,
  });
}
articles.sort(
  (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
);
await fs.writeFile(
  "src/content/article-index.json",
  JSON.stringify(articles, null, 2) + "\n",
);
