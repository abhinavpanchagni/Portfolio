import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Github,
} from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";
import { ProjectDemo } from "@/components/ProjectDemo";
import { projects } from "@/data/projects";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((item) => item.slug === slug);
  if (!p) return {};
  const url = "/projects/" + slug + "/";
  const title = p.name + " · Case study";
  return {
    title,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description: p.summary,
      url,
      images: ["/social-preview.png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: p.summary,
      images: ["/social-preview.png"],
    },
  };
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const next = projects.find((p) => p.slug !== slug)!;
  return (
    <main id="main" className={"case-page case-" + slug}>
      <div className="shell" id="top">
        <Link href="/#work" className="back-link">
          <ArrowLeft size={16} /> Selected work
        </Link>
        <header className="case-intro">
          <SectionLabel>Case study / {project.category}</SectionLabel>
          <h1>
            {project.name}
            <em>.</em>
          </h1>
          <h2>{project.subtitle}</h2>
          <p>{project.summary}</p>
          <a
            className="case-link"
            href={project.repo}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17} /> Project repository <ArrowUpRight size={16} />
          </a>
        </header>
        <div className="case-columns">
          <div className="case-prose">
            <section>
              <SectionLabel>Overview</SectionLabel>
              <h2>The problem</h2>
              <p>{project.problem}</p>
            </section>
            <section>
              <h2>Technical approach</h2>
              <p>{project.approach}</p>
            </section>
            <section>
              <h2>System architecture</h2>
              <ol className="workflow">
                {project.demo.stages.map((stage) => (
                  <li key={stage.name}>
                    <strong>{stage.name}</strong>
                    <span>{stage.text}</span>
                  </li>
                ))}
              </ol>
              <small className="muted">
                Conceptual workflow using illustrative data.
              </small>
            </section>
            <section>
              <h2>Key features</h2>
              <ul className="case-features">
                {project.features.map((feature) => (
                  <li key={feature}>
                    <Check />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2>
                {slug === "pausepay"
                  ? "Backend verification"
                  : "Inside the backend"}
              </h2>
              <p>{project.verification}</p>
              <a
                className="text-link"
                href={project.source}
                target="_blank"
                rel="noreferrer"
              >
                {project.sourceLabel} <ArrowUpRight size={15} />
              </a>
            </section>
            <section>
              <h2>Technology stack</h2>
              <ul className="tags">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>
          <aside
            className="case-aside"
            aria-label="Interactive system demonstration"
          >
            <ProjectDemo project={project} />
          </aside>
        </div>
        <Link href={"/projects/" + next.slug + "/"} className="next-project">
          <span>
            <span className="mono">Next case study</span>
            <strong>{next.name}</strong>
          </span>
          <ArrowRight />
        </Link>
      </div>
    </main>
  );
}
