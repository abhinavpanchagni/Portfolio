import {
  ArrowDownToLine,
  ArrowUpRight,
  Github,
  Mail,
  Radio,
  SatelliteDish,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import { CopyEmail } from "./ContactActions";
import { SectionLabel } from "./SectionLabel";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="contact contact-space section-pad"
      aria-labelledby="contact-title"
    >
      <div className="shell contact-grid">
        <div className="contact-intro">
          <SectionLabel>Open a channel</SectionLabel>
          <h2 id="contact-title">
            Good ideas
            <br />
            deserve <em>contact.</em>
          </h2>
          <p>{profile.contact}</p>
          <div className="contact-radar" aria-hidden="true">
            <span />
            <span />
            <span />
            <SatelliteDish />
            <i />
          </div>
          <span className="contact-coordinate mono">
            HYDERABAD, INDIA · UTC +05:30
          </span>
        </div>
        <div className="transmission-console" data-reveal>
          <div className="transmission-head">
            <Radio size={16} />
            <span>DIRECT TRANSMISSION</span>
            <span className="channel-indicator">EMAIL</span>
          </div>
          <div className="transmission-body">
            <span className="mono contact-label">TO</span>
            <p className="recipient-name">{profile.name}</p>
            <div className="email-row">
              <a href={"mailto:" + profile.email}>
                {profile.email}
                <ArrowUpRight />
              </a>
              <CopyEmail />
            </div>
            <div className="transmission-divider" />
            <p className="transmission-copy">
              A project to build. A question to explore.
              <br />A conversation worth starting.
            </p>
            <a
              className="button primary send-message"
              href={"mailto:" + profile.email}
            >
              <Mail size={18} /> Start a conversation <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="contact-destinations">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github />
              <span>
                <small>Explore the source</small>GitHub
              </span>
              <ArrowUpRight />
            </a>
            <a href={profile.resume} download>
              <ArrowDownToLine />
              <span>
                <small>Get the full picture</small>Download résumé
              </span>
            </a>
          </div>
          {profile.linkedin && (
            <a
              className="text-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
