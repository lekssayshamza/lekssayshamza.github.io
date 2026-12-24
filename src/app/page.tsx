import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import {
  profile,
  projects,
  experience,
  achievements,
  links,
  asset,
} from "@/content/portfolio";
import { ProjectCard } from "@/components/Projects";
import { articles } from "@/lib/articles";
export default function Home() {
  return (
    <>
      <section className="introspread">
        <div>
          <p className="byline">
            <span />
            Personal portfolio
          </p>
          <h1>
            Hamza <i>Lekssays.</i>
          </h1>
          <p className="opening">
            I’m a cybersecurity engineering student in Morocco. I study how web
            applications break and build tools to help make them more secure.
          </p>
          <div className="introactions">
            <Link href="#work">
              Explore my work <ArrowDownRight size={17} />
            </Link>
            <Link href="/about/">
              More about me <span>→</span>
            </Link>
            {profile.resume && <a href={asset(profile.resume)}>Résumé</a>}
          </div>
        </div>
        <aside className="margin-note">
          <span className="notehead">Currently</span>
          <p>Studying IT security at {profile.university}.</p>
          {profile.availability && (
            <>
              <hr />
              <p>{profile.availability}</p>
            </>
          )}
          <div className="noteplace">
            <MapPin size={14} />
            {profile.location}
          </div>
        </aside>
      </section>
      <section id="work" className="workspread">
        <div className="workheading">
          <h2>
            Selected <i>work</i>
          </h2>
          <Link href="/projects/">
            All projects <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="worklist">
          {projects
            .filter((p) => p.featured)
            .map((p) => (
              <ProjectCard key={p.name} p={p} compact />
            ))}
        </div>
      </section>
      <section className="afterword">
        <h2>Beyond the projects</h2>
        <div>
          <p>
            At {experience.company}, I worked on automotive cybersecurity labs
            with OpenPLC and Modbus TCP.
          </p>
          <Link href="/experience/">Internship notes ↗</Link>
        </div>
        <div>
          <p>
            I’ve worked through {achievements.labs} PortSwigger labs and reached
            the {achievements.rank.toLowerCase()} on TryHackMe.
          </p>
          <Link href="/achievements/">Training and credentials ↗</Link>
        </div>
      </section>
      {articles.length > 0 && (
        <section className="afterword">
          <h2>Recent writing</h2>
          {articles.slice(0, 2).map((a) => (
            <Link key={a.slug} href={"/writeups/" + a.slug + "/"}>
              {a.title}
            </Link>
          ))}
        </section>
      )}
      <div className="signoff">
        <h2>Get in touch.</h2>
        <a href={links.LinkedIn}>Connect on LinkedIn ↗</a>
      </div>
    </>
  );
}
