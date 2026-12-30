import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Download,
  Terminal,
  Network,
  Cpu,
} from 'lucide-react';
import { profile } from '../data/profile';
import { experience } from '../data/experience';
import { skills } from '../data/skills';
import { Projects } from '../components/sections/Projects';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ExternalLink } from '../components/ui/ExternalLink';
export default function Home() {
  return (
    <>
      <section id="home" className="hero shell">
        <div className="hero-topline">
          <span className="eyebrow">
            <span className="status-dot" /> Personal portfolio
          </span>
          <span className="mono hero-edition">LEARN. BUILD. ITERATE.</span>
        </div>
        <div className="hero-grid">
          <div>
            <h1>
              {profile.name.split(' ').map((part, i) => (
                <span key={part}>
                  {i > 0 && <br />}
                  {part}
                </span>
              ))}
              <span className="accent">.</span>
            </h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-intro">{profile.introduction}</p>
            <div className="hero-actions">
              <a href="#projects" className="button primary">
                Explore projects <ArrowRight size={17} />
              </a>
              <ExternalLink href={profile.github} className="button secondary">
                <Github size={17} /> View GitHub
              </ExternalLink>
              {profile.resume && (
                <a
                  className="button secondary"
                  href={`${import.meta.env.BASE_URL}${profile.resume}`}
                  download
                >
                  <Download size={17} /> Download résumé
                </a>
              )}
            </div>
          </div>
          <div
            className="hero-system"
            aria-label="Areas of interest: learning, engineering and systems"
          >
            <div className="system-heading">
              <span className="mono">AREAS OF INTEREST</span>
              <span className="status-dot" />
            </div>
            <div className="system-row">
              <span className="system-icon">
                <Network size={24} />
              </span>
              <div>
                <span className="mono">01 / INTELLIGENCE</span>
                <h2>Learning from data</h2>
                <p>Computer vision · Deep learning</p>
              </div>
            </div>
            <div className="system-connector" />
            <div className="system-row">
              <span className="system-icon">
                <Terminal size={24} />
              </span>
              <div>
                <span className="mono">02 / ENGINEERING</span>
                <h2>Building with intent</h2>
                <p>APIs · Software · Data structures</p>
              </div>
            </div>
            <div className="system-connector" />
            <div className="system-row">
              <span className="system-icon">
                <Cpu size={24} />
              </span>
              <div>
                <span className="mono">03 / SYSTEMS</span>
                <h2>Exploring efficiency</h2>
                <p>Concurrency · ML infrastructure</p>
              </div>
            </div>
            <div className="system-footer mono">Understanding the model. And what runs it.</div>
          </div>
        </div>
        <div className="hero-bottom">
          <span>From model architecture to software systems.</span>
          <a href="#about">
            A little more about me <ArrowDown size={15} />
          </a>
        </div>
      </section>
      <section id="about" className="section shell about-grid">
        <SectionHeading number="01" label="About" title="Curiosity is the starting point." />
        <div className="about-copy">
          <p className="lead">{profile.about}</p>
          <p>{profile.perspective}</p>
          <div className="education">
            <span className="eyebrow">Education</span>
            <h3>{profile.education.degree}</h3>
            <p>{profile.education.detail}</p>
            <div className="award-list">
              {profile.education.awards.map((award) => (
                <span key={award}>{award}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Projects />
      <section id="experience" className="section shell experience-grid">
        <SectionHeading number="03" label="Experience" title="A wider perspective.">
          Understanding the people and decisions behind the technology.
        </SectionHeading>
        <div className="timeline">
          {experience.map((item) => (
            <article key={item.company} className="experience-item">
              <p className="eyebrow">{item.period}</p>
              <h3>
                {item.company}
                <span> / {item.parent}</span>
              </h3>
              <p className="experience-role">{item.role}</p>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section id="skills" className="section shell">
        <SectionHeading number="04" label="Toolkit" title="Tools for the problem at hand.">
          Hands-on project experience, with room to keep learning.
        </SectionHeading>
        <div className="skills-grid">
          {skills.map((group, i) => (
            <article className="skill-group" key={group.name}>
              <span className="mono skill-number">0{i + 1}</span>
              <h3>{group.name}</h3>
              <p>{group.note}</p>
              <ul>
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="exploring">
          <div>
            <span className="eyebrow">
              <span className="status-dot" /> Currently exploring
            </span>
            <h3>The next questions.</h3>
            <p>Learning and research interests, including snnTorch and neuromorphic computing.</p>
          </div>
          <ul>
            {profile.exploring.map((topic) => (
              <li key={topic}>
                <ArrowUpRight size={14} />
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="contact" className="section shell contact">
        <div>
          <p className="eyebrow">05 / Contact</p>
          <h2>
            Good work starts
            <br />
            with a conversation<span className="accent">.</span>
          </h2>
          <p>
            Interested in machine learning, software engineering,
            <br className="desktop-break" /> or a shared technical question? Let’s connect.
          </p>
        </div>
        <div className="contact-links">
          <ExternalLink href={profile.linkedin}>
            Connect on LinkedIn <ArrowUpRight size={22} />
          </ExternalLink>
          <ExternalLink href={profile.github}>
            Explore my GitHub <ArrowUpRight size={22} />
          </ExternalLink>
          {profile.email && (
            <a href={`mailto:${profile.email}`}>
              {profile.email}
              <ArrowUpRight size={22} />
            </a>
          )}
        </div>
      </section>
    </>
  );
}
