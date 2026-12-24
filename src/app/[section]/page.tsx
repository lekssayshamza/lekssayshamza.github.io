import { notFound } from "next/navigation";
import {
  destinations,
  profile,
  education,
  languages,
  skills,
  experience as e,
  achievements as a,
  courses,
  contactLinks,
  asset,
} from "@/content/portfolio";
import { metadataFor } from "@/lib/metadata";
import { ProjectCollection } from "@/components/Projects";
import ArticleList from "@/components/ArticleList";
const descriptions: Record<string, string> = {
  About: "Background, education and the work I’m looking for.",
  Projects:
    "A collection of security tools, training environments and delivery pipelines.",
  Experience: "Practical experience in cybersecurity engineering.",
  Skills: "The tools I use in my projects and labs.",
  Achievements: "Hands-on training and course completions.",
  Writeups: "Technical notes and selected lab writeups.",
  Contact:
    "Connect with me about security engineering and internship opportunities.",
};
export function generateStaticParams() {
  return destinations.slice(1).map((s) => ({ section: s.toLowerCase() }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const title = destinations.find((s) => s.toLowerCase() === section) || "Page";
  return metadataFor(title, descriptions[title], "/" + section + "/");
}
function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const name = destinations.find((x) => x.toLowerCase() === section);
  if (!name) notFound();
  return (
    <div className={"inner chapter " + section}>
      <div className="chaptertitle">
        <h1>
          {name}
          <em>.</em>
        </h1>
        <p className="lede">{descriptions[name]}</p>
      </div>
      <div className="chapterbody">
        {name === "Projects" && <ProjectCollection />}
        {name === "Writeups" && <ArticleList />}
        {name === "About" && (
          <>
            <p>
              I’m {profile.name}, a cybersecurity engineering student at the{" "}
              {profile.school}, {profile.university}, in Morocco. I expect to
              graduate in 2027.
            </p>
            <p>
              {profile.intro} My interests include penetration testing,
              vulnerability research, AI security, DevSecOps and cloud security.
            </p>
            {profile.availability && (
              <blockquote>{profile.availability}</blockquote>
            )}
            <h2>Education</h2>
            {education.map(([year, title, detail], i) => (
              <div className="row" key={year}>
                <small>{year}</small>
                <h3>{title}</h3>
                <p>
                  {detail}
                  {i < 2 && " · " + profile.school + " · " + profile.university}
                </p>
              </div>
            ))}
            <h2>Languages</h2>
            <Tags items={languages} />
          </>
        )}
        {name === "Experience" && (
          <>
            <small>{e.period}</small>
            <h2>
              {e.role} · {e.company}
            </h2>
            <p>{e.description}</p>
            <ul>
              {e.activities.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Tags items={e.tech} />
          </>
        )}
        {name === "Skills" &&
          Object.entries(skills).map(([n, items]) => (
            <div className="row" key={n}>
              <h2>{n}</h2>
              {n === "AI Security" && (
                <p>A developing area of interest and practical exploration.</p>
              )}
              <Tags items={items} />
            </div>
          ))}
        {name === "Achievements" && (
          <>
            <div className="row">
              <h2>TryHackMe</h2>
              <p>
                I reached the {a.rank.toLowerCase()}, completed {a.rooms} rooms
                and finished the {a.path} learning path.
              </p>
            </div>
            <div className="row">
              <h2>PortSwigger Web Security Academy</h2>
              <p>I’ve completed {a.labs} labs in web application security.</p>
            </div>
            <h2>Courses I’ve completed</h2>
            {courses.map((c) => (
              <div key={c.name} className="row">
                <small>{c.issuer}</small>
                <h3>{c.name}</h3>
                {c.verification && (
                  <a href={c.verification}>Verify credential ↗</a>
                )}
                {c.image && (
                  <img src={asset(c.image)} alt={c.name + " credential"} />
                )}
              </div>
            ))}
          </>
        )}
        {name === "Contact" && (
          <>
            {profile.availability && (
              <blockquote>{profile.availability}</blockquote>
            )}
            {Object.entries(contactLinks).map(([n, url]) => (
              <a className="contactrow" key={n} href={url}>
                {n}
                <span>↗</span>
              </a>
            ))}
            {profile.resume && <a href={asset(profile.resume)}>Résumé</a>}
          </>
        )}
      </div>{" "}
    </div>
  );
}
