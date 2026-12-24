import Link from "next/link";
import { ArrowRight } from "lucide-react";
export function Section({
  label,
  title,
  href,
  action,
  children,
}: {
  label: string;
  title: string;
  href?: string;
  action?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section">
      <div className="sectionhead">
        <div>
          <div className="eyebrow">
            <i />
            {label}
          </div>
          <h2>{title}</h2>
        </div>
        {href && (
          <Link className="textlink" href={href}>
            {action}
            <ArrowRight size={15} />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
