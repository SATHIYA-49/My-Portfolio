import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Download, ExternalLink, FileCheck, Mail } from "lucide-react";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import PipelineShowcase from "@/components/PipelineShowcase";
import AnimatedName from "@/components/AnimatedName";
import { PopReveal, Reveal } from "@/components/motion";
import { education, experience, links, projects, skills } from "@/lib/data";
import type { TimelineEntry } from "@/lib/data";

const has = (path: string) => existsSync(join(process.cwd(), "public", path));
const out = { target: "_blank", rel: "noopener noreferrer" };

function Section({ id, title, soft, children }: { id: string; title: string; soft?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 md:py-28 ${soft ? "bg-surface/35" : ""}`}>
      <div className="wrap">
        <Reveal>
          <div className="mb-10 flex items-end gap-5">
            <div>
              <h2 className="text-3xl md:text-4xl">{title}</h2>
            </div>
            <div className="section-rule mb-2 hidden flex-1 sm:block" />
          </div>
        </Reveal>
        <Reveal delay={0.08}>{children}</Reveal>
      </div>
    </section>
  );
}

function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <div className="relative py-2">
      <span aria-hidden="true" className="absolute bottom-0 left-[3px] top-0 w-px bg-foreground/70" />
      <ol className="space-y-9">
        {items.map((item, index) => {
          const years = [...new Set(item.date.match(/\b\d{4}\b/g) ?? [])];
          const year = years.join(" – ") || item.date;

          return (
            <li key={item.title} className="relative pl-8">
              <span
                aria-hidden="true"
                className="absolute left-[3px] top-2 h-2 w-2 -translate-x-1/2 rounded-full bg-foreground"
              />
              <Reveal delay={index * 0.12}>
                <>
                  <p className="font-bold leading-tight text-foreground">{year}</p>
                  <h3 className="mt-2 text-xl">{item.title}</h3>
                  {(item.organization || item.location) && (
                    <p className="mt-1 text-sm text-muted">
                      {item.organization}
                      {item.organization && item.location && " · "}
                      {item.location}
                    </p>
                  )}
                  {item.date !== year && <p className="mt-1 text-sm text-muted">{item.date}</p>}
                  <p className="mt-2 max-w-3xl text-muted">{item.description}</p>
                  {item.responsibilities && (
                    <div className="mt-4">
                      <p className="text-sm font-semibold text-foreground">Key responsibilities</p>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                        {item.responsibilities.map((responsibility) => (
                          <li key={responsibility}>{responsibility}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {item.skills && (
                    <p className="mt-3 text-sm text-muted">
                      <span className="font-semibold text-foreground">Skills:</span>{" "}
                      {item.skills.join(", ")}
                    </p>
                  )}
                </>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual relative mx-auto hidden aspect-square w-full max-w-[34rem] md:block" aria-hidden="true">
      <svg className="hero-visual__art" viewBox="0 0 520 520" fill="none">
        <ellipse className="hero-visual__orbit" cx="260" cy="260" rx="211" ry="116" transform="rotate(-28 260 260)" />
        <ellipse className="hero-visual__orbit hero-visual__orbit--inner" cx="260" cy="260" rx="166" ry="184" transform="rotate(31 260 260)" />
        <path className="hero-visual__route" d="M66 348C129 302 140 196 218 175c80-22 136 74 236 12" />
        <path className="hero-visual__route hero-visual__route--secondary" d="M88 166c60 68 87 169 178 189 68 15 96-36 169-45" />

        <g className="hero-visual__float hero-visual__back-card">
          <rect x="161" y="115" width="228" height="280" rx="24" />
          <path d="M188 155h76M188 174h46M188 203h166" />
          <path d="M188 224h166M188 241h166M188 258h166M188 275h166" />
          <path d="M188 224v51M221 224v51M254 224v51M287 224v51M320 224v51M353 224v51" />
        </g>

        <g className="hero-visual__float hero-visual__main-card">
          <rect className="hero-visual__card" x="135" y="137" width="250" height="278" rx="25" />
          <path className="hero-visual__card-line" d="M164 174h66M164 191h42" />
          <circle className="hero-visual__status" cx="342" cy="176" r="5" />
          <path className="hero-visual__gridline" d="M164 233h192M164 274h192M164 315h192M164 356h192" />
          <path className="hero-visual__bars" d="M184 337v-39M216 337v-68M248 337v-47M280 337v-91M312 337v-57M344 337v-81" />
          <path className="hero-visual__chart-line" d="m172 294 42-19 34 8 40-48 34 17 42-38" />
          <circle className="hero-visual__chart-point" cx="322" cy="252" r="4" />
          <circle className="hero-visual__chart-point" cx="364" cy="214" r="4" />
        </g>

        <circle className="hero-visual__node hero-visual__node--one" cx="85" cy="345" r="7" />
        <circle className="hero-visual__node hero-visual__node--two" cx="440" cy="187" r="6" />
        <circle className="hero-visual__node hero-visual__node--three" cx="425" cy="311" r="5" />
        <circle className="hero-visual__node hero-visual__node--four" cx="124" cy="175" r="5" />
      </svg>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PipelineShowcase />
      <Nav />
      <main id="main" className="site-content">
        <section
          id="home"
          className="relative isolate overflow-hidden border-b border-line"
        >
          <div aria-hidden="true" className="hero-background pointer-events-none absolute inset-0 z-0">
          </div>
          <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 z-[1]" />
          <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0 z-[1]" />
          <div className="wrap relative z-10 grid min-h-[calc(100svh-5.5rem)] grid-cols-1 items-center gap-8 py-14 md:grid-cols-[minmax(0,1.08fr)_minmax(17rem,0.92fr)] md:gap-2 md:py-16 lg:py-12">
            <div className="hero-copy relative z-10 max-w-2xl backdrop-blur-sm">
              <AnimatedName />
              
              <div className="mt-8 flex flex-wrap gap-3">
                <PopReveal delay={0.8}>
                  <a href="#projects" className="btn btn-primary">
                    Explore projects <ArrowDown size={17} aria-hidden="true" />
                  </a>
                </PopReveal>
                <PopReveal delay={0.94}>
                  <a href="#contact" className="btn">
                    Get in touch <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </PopReveal>
                {has("resume.pdf") && (
                  <PopReveal delay={1.08}>
                    <a href="/resume.pdf" download className="btn">
                      <Download size={17} aria-hidden="true" /> Resume
                    </a>
                  </PopReveal>
                )}
              </div>
              
            </div>
            <HeroVisual />
            <a
              href="#about"
              className="absolute bottom-7 right-12 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted transition hover:text-accent-ink xl:flex"
            >
              Scroll to explore <span className="h-px w-10 bg-accent/70" />
            </a>
          </div>
        </section>

        <Section id="about" title="About me" soft>
          <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
              Curious by nature.<br /><span className="text-accent-ink">Grounded in data.</span>
            </p>
            <div className="max-w-3xl space-y-4 text-muted">
              <p>I am a final-year M.Sc. Data Science student at PMIST, Thanjavur, after completing my B.Sc. in Data Science.</p>
              <p>I enjoy turning messy information into something a person can act on: cleaning it, exploring it and showing it clearly. In 2026 I practised this as a Data Analytics Intern at Imaggar Technologies.</p>
              <p>My projects include a customer review analysis platform and tamil-names, a Python package published on PyPI.</p>
              <p>I am early in my career and learning steadily, with a growing interest in business intelligence, machine learning and backend development.</p>
            </div>
          </div>
        </Section>

        <Section id="skills" title="Skills and technologies">
          <div className="grid gap-3 md:grid-cols-3">
            {skills.map(([group, list], index) => (
              <article key={group} className="glass-card rounded-2xl p-6 md:p-8">
                <p className="mb-8 text-sm font-semibold text-accent-ink">0{index + 1}</p>
                <h3 className="text-xl">{group}</h3>
                <p className="mt-3 text-muted">{list}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Selected projects" soft>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className={`project-card glass-card overflow-hidden rounded-2xl ${index === 0 ? "md:col-span-2 md:grid md:grid-cols-[0.9fr_1.1fr]" : ""}`}
              >
                {has(`projects/${project.image}`) ? (
                  <div className="relative aspect-video overflow-hidden bg-surface/30">
                    <Image
                      src={`/projects/${project.image}`}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-cover transition duration-500 hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <div className="project-art" aria-hidden="true">
                    <span className="project-art__core" />
                  </div>
                )}
                <div className="p-6 md:p-8">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-ink">Project 0{index + 1}</p>
                    {project.status && <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">{project.status}</span>}
                  </div>
                  <h3 className="text-2xl">{project.title}</h3>
                  <p className="mt-3 text-muted">{project.summary}</p>
                  <details className="mt-6 border-t border-line pt-4">
                    <summary className="cursor-pointer font-semibold text-foreground transition hover:text-accent-ink">View project notes</summary>
                    <dl className="mt-4 space-y-4">
                      {project.details.map(([label, detail]) => (
                        <div key={label}>
                          <dt className="text-sm font-semibold text-accent-ink">{label}</dt>
                          <dd className="mt-1 break-words text-sm text-muted">
                            {detail.startsWith("github.com/") ? (
                              <a
                                href={`https://${detail}`}
                                {...out}
                                className="break-all underline decoration-accent/60 underline-offset-4 hover:text-accent-ink"
                              >
                                {detail}
                              </a>
                            ) : detail}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Internship experience">
          <Timeline items={experience} />
        </Section>

        <Section id="education" title="Education" soft>
          <Timeline items={education} />
        </Section>

        <Section id="certifications" title="Certification">
          <Timeline
            items={[
              {
                date: "July 2026",
                title: "Data Analytics internship completion",
                description: "Imaggar Technologies",
              },
            ]}
          />
          {has("certificate.pdf") && (
            <a href="/certificate.pdf" {...out} className="btn mt-6">
              <FileCheck size={17} aria-hidden="true" /> View certificate
            </a>
          )}
        </Section>

        <Section id="contact" title="Let’s talk about data roles and internships" soft>
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div>
              <p className="max-w-sm text-muted">Have a role, internship, or data project in mind? Send a note and I’ll get back to you.</p>
              <a href={`mailto:${links.email}`} className="mt-6 inline-flex items-center gap-2 break-all text-accent-ink underline decoration-accent/60 underline-offset-4">
                <Mail size={17} aria-hidden="true" />{links.email}
              </a>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={links.linkedin} {...out} className="btn">
                  LinkedIn <ExternalLink size={15} aria-hidden="true" />
                </a>
                <a href={links.github} {...out} className="btn">
                  GitHub <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
            <Contact />
          </div>
        </Section>
      </main>
      <footer className="site-content border-t border-line py-8">
        <div className="wrap flex flex-col justify-between gap-5 text-sm text-muted sm:flex-row sm:items-center">
          <p>© 2027 Sathiya Vasudevan · M.Sc. Data Science</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="#about" className="transition hover:text-accent-ink">About</a>
            <a href="#projects" className="transition hover:text-accent-ink">Projects</a>
            <a href={links.linkedin} {...out} className="transition hover:text-accent-ink">LinkedIn</a>
            <a href={links.github} {...out} className="transition hover:text-accent-ink">GitHub</a>
          </div>
        </div>
      </footer>
    </>
  );
}
