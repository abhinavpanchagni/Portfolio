import Link from "next/link";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Award,
  Binary,
  Blocks,
  Braces,
  ChevronDown,
  Cpu,
  Database,
  Github,
  Globe2,
  Layers3,
  Mail,
  MapPin,
  Network,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { MagneticLink } from "@/components/MagneticLink";
import { OrbitalHero } from "@/components/OrbitalHero";
import { ContactSection } from "@/components/ContactSection";
import { ProjectDemo } from "@/components/ProjectDemo";
import { SectionLabel } from "@/components/SectionLabel";
import { awards, education, profile, skills } from "@/data/portfolio";
import { projects, repositoryProjects } from "@/data/projects";

const focusIcons = [Layers3, Network, Blocks, ShieldCheck];
const skillIcons = [Braces, Blocks, Globe2, Database, Wrench, Cpu, Users];

export default function Home() {
  return (
    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="shell hero-body">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="signal-bars" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              {profile.name} <b>/</b> Engineering portfolio
            </div>
            <h1 id="hero-title" aria-label={profile.headline.join(" ")}>
              {profile.headline.map((word, index) => (
                <span
                  className={"mask line-" + index}
                  key={word}
                  aria-hidden="true"
                >
                  {index === 0 ? <span>{word}</span> : <em>{word}</em>}
                </span>
              ))}
            </h1>
            <p className="intro">{profile.introduction}</p>
            <div className="hero-actions flex flex-wrap items-center">
              <MagneticLink />
              <a className="button secondary" href={profile.resume} download>
                Download résumé <ArrowDownToLine size={17} />
              </a>
            </div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github />
                GitHub
                <ArrowUpRight />
              </a>
              <span />
              <a href={"mailto:" + profile.email}>
                <Mail />
                Email
                <ArrowUpRight />
              </a>
            </div>
          </div>
          <OrbitalHero />
        </div>
        <div className="hero-foot shell">
          <a href="#about">
            <span className="scroll-line" />
            <ArrowDown size={13} />
            Scroll to explore
          </a>
          <span>
            <MapPin size={13} />
            {profile.location}
          </span>
        </div>
      </section>
      <section
        className="shell about section-pad"
        id="about"
        aria-labelledby="about-title"
      >
        <div>
          <SectionLabel>About me</SectionLabel>
          <h2 id="about-title">
            Behind the
            <br /> <em>systems.</em>
          </h2>
        </div>
        <div className="about-content" data-reveal>
          <p className="lead">{profile.about[0]}</p>
          <p>{profile.about[1]}</p>
          <ul className="focus-list">
            {profile.focus.map((item, i) => {
              const Icon = focusIcons[i];
              return (
                <li key={item}>
                  <Icon />
                  {item}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section
        className="work-section section-pad"
        id="work"
        aria-labelledby="work-title"
      >
        <div className="shell">
          <SectionLabel>Built & explored</SectionLabel>
          <h2 id="work-title">
            Selected <em>work.</em>
          </h2>
          {projects.map((project, i) => (
            <article
              className={"project-row project-" + project.slug}
              key={project.slug}
            >
              <div className="project-story" data-reveal>
                <div className="project-id mono">
                  <span>0{i + 1}</span> / {project.category}
                </div>
                <h3>{project.name}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p>{project.summary}</p>
                <p className="implementation">{project.approach}</p>
                <ul className="tags">
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <Link
                    href={"/projects/" + project.slug + "/"}
                    className="case-link"
                    aria-label={"View case study for " + project.name}
                  >
                    View case study <ArrowRight size={17} />
                  </Link>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="repo-link"
                    aria-label={project.name + " on GitHub"}
                  >
                    <Github size={17} /> GitHub
                  </a>
                </div>
              </div>
              <div data-reveal>
                <ProjectDemo project={project} />
              </div>
            </article>
          ))}
          <div className="repository-section">
            <div className="repository-heading">
              <h3>
                More from the <em>launchpad.</em>
              </h3>
              <a
                href={profile.github + "?tab=repositories"}
                target="_blank"
                rel="noreferrer"
              >
                All repositories <Github size={16} />
              </a>
            </div>
            <div className="repository-grid">
              {repositoryProjects.map((project) => (
                <article
                  key={project.name}
                  className="repository-card"
                  data-reveal
                >
                  <span className="mono">{project.category}</span>
                  <h4>{project.name}</h4>
                  <p>{project.summary}</p>
                  <ul className="repository-features">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <ul className="tags">
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="repository-links">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github size={15} />
                        {link.label}
                        <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section
        id="skills"
        className="shell section-pad split-section"
        aria-labelledby="skills-title"
      >
        <div>
          <SectionLabel>Toolkit</SectionLabel>
          <h2 id="skills-title">
            Technical
            <br /> <em>expertise.</em>
          </h2>
        </div>
        <div className="skill-list">
          {skills.map((group, i) => {
            const Icon = skillIcons[i];
            return (
              <details key={group.name} name="skill" open={i === 0}>
                <summary>
                  <Icon />
                  <span>{group.name}</span>
                  <ChevronDown />
                </summary>
                <ul className="tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            );
          })}
        </div>
      </section>
      <section
        className="awards-section section-pad"
        id="achievements"
        aria-labelledby="award-title"
      >
        <div className="shell">
          <SectionLabel>Recognition</SectionLabel>
          <h2 id="award-title">
            Achievements<em>.</em>
          </h2>
          <div className="award-list">
            {awards.map((award, i) => (
              <article key={award.title} className="award" data-reveal>
                <div className="award-mark" aria-hidden="true">
                  {i === 0 ? (
                    <>
                      <small>{award.mark}</small>
                      {award.number}
                    </>
                  ) : (
                    <>
                      <span>2</span>
                      <sup>nd</sup>
                    </>
                  )}
                </div>
                <div>
                  <span className="award-date mono">
                    {i === 0 ? <Binary /> : <Award />}
                    {award.date}
                  </span>
                  <h3>{award.title}</h3>
                  <p>{award.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        id="education"
        className="shell section-pad split-section education"
        aria-labelledby="education-title"
      >
        <div>
          <SectionLabel>Academic background</SectionLabel>
          <h2 id="education-title">
            Education<em>.</em>
          </h2>
        </div>
        <div className="timeline">
          {education.map((school) => (
            <article key={school.school} data-reveal>
              <span className="mono">{school.years}</span>
              <h3>{school.school}</h3>
              <p>{school.course}</p>
              <span className="location">
                <MapPin size={14} />
                {school.place}
              </span>
              <details>
                <summary>
                  Academic result <ChevronDown size={14} />
                </summary>
                <p>{school.score}</p>
              </details>
            </article>
          ))}
        </div>
      </section>
      <ContactSection />
    </main>
  );
}
