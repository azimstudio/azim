import { notFound } from "next/navigation";
import { content, hasLocale } from "./content";
import TypeLine from "./type-line";
import DecodeText from "./decode-text";
import HeroPortrait from "./hero-portrait";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = content[lang];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://azimstudio.vercel.app";

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Admin Zaid Ibáñez Martínez",
    jobTitle: t.hero.role,
    email: `mailto:${t.contact.email}`,
    affiliation: { "@type": "Organization", name: "Instituto de Geología, UNAM" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Nacional Autónoma de México" },
    knowsAbout: [
      "Ciencia de datos",
      "Aprendizaje automático",
      "Paleontología computacional",
      "Visualización 3D",
      "Desarrollo web",
    ],
    url: `${siteUrl}/${lang}`,
    sameAs: t.contact.links.map((l) => l.href),
  };

  return (
    <div className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Hero */}
      <section className="hero">
        <div className="strata" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><TypeLine text={`// ${t.hero.eyebrow}`} speed={16} delay={120} /></p>
            <h1><TypeLine text={t.hero.name} speed={15} delay={420} /></h1>
            <p className="role"><TypeLine text={t.hero.role} speed={18} delay={900} /></p>
            <p className="tagline"><TypeLine text={t.hero.tagline} speed={20} delay={1450} caret /></p>
            <p className="lead">{t.hero.lead}</p>

            <div className="hero-cta">
              <a className="btn btn-primary" href="#projects">
                {t.hero.ctaProjects}
              </a>
              <a className="btn btn-ghost" href="#contact">
                {t.hero.ctaContact}
              </a>
            </div>

            <ul className="meta-line">
              <li>{t.hero.location}</li>
              <li>{t.hero.status}</li>
            </ul>
          </div>

          <HeroPortrait
            label={t.hero.portraitLabel}
            slides={[
              {
                src: "/retrato/admin-zaid-cine.webp",
                alt: t.hero.portraitAlt,
              },
              {
                src: "/retrato/admin-zaid-premio.webp",
                alt: t.hero.portraitAltSecondary,
              },
            ]}
          />
        </div>
      </section>

      {/* About */}
      <section id="about" aria-labelledby="about-title" suppressHydrationWarning>
        <div className="section-head">
          <span className="section-num">[01]</span>
          <h2 id="about-title"><DecodeText text={t.about.title} /></h2>
        </div>
        <div className="about-grid">
          <div className="about-text">
            <p className="about-lead">{t.about.lead}</p>
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="facts">
            {t.about.facts.map((f) => (
              <li key={f.label}>
                <span className="k">{f.label}</span>
                <span className="v">{f.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" aria-labelledby="timeline-title" suppressHydrationWarning>
        <div className="section-head">
          <span className="section-num">[02]</span>
          <h2 id="timeline-title"><DecodeText text={t.timeline.title} /></h2>
        </div>
        <p className="section-lead">{t.timeline.lead}</p>
        <ol className="tl">
          {t.timeline.items.map((item) => (
            <li key={`${item.period}-${item.role}`}>
              <span className="period">{item.period}</span>
              <h3>{item.role}</h3>
              <p className="org">
                {item.org} · {item.place}
              </p>
              <ul>
                {item.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {"link" in item && item.link ? (
                <a
                  className="tl-link"
                  href={item.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.link.label} <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      {/* Projects */}
      <section id="projects" aria-labelledby="projects-title" suppressHydrationWarning>
        <div className="section-head">
          <span className="section-num">[03]</span>
          <h2 id="projects-title"><DecodeText text={t.projects.title} /></h2>
        </div>
        <p className="section-lead">{t.projects.lead}</p>
        <div className="grid">
          {t.projects.items.map((p, i) => (
            <article className="card" key={p.title}>
              <span className="card-index">[{String(i + 1).padStart(2, "0")}]</span>
              <div className="card-top">
                <h3>{p.title}</h3>
                <span className="period">{p.period}</span>
              </div>
              <p className="role-label">{p.role}</p>
              <p>{p.description}</p>
              <ul className="chips" aria-label="Tecnologías">
                {p.stack.map((s) => (
                  <li className="chip" key={s}>
                    {s}
                  </li>
                ))}
              </ul>
              {"link" in p && p.link ? (
                <a className="card-link" href={p.link.href} target="_blank" rel="noopener noreferrer">
                  {p.link.label} <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" aria-labelledby="skills-title" suppressHydrationWarning>
        <div className="section-head">
          <span className="section-num">[04]</span>
          <h2 id="skills-title"><DecodeText text={t.skills.title} /></h2>
        </div>
        <p className="section-lead">{t.skills.lead}</p>
        <div className="skills-grid">
          {t.skills.groups.map((g) => (
            <div className="skill-group" key={g.title}>
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" aria-labelledby="contact-title" suppressHydrationWarning>
        <div className="section-head">
          <span className="section-num">[05]</span>
          <h2 id="contact-title"><DecodeText text={t.contact.title} /></h2>
        </div>
        <p className="section-lead">{t.contact.lead}</p>

        <div className="contact-box">
          <div>
            <a className="email" href={`mailto:${t.contact.email}`}>
              {t.contact.email}
            </a>
            <p className="contact-loc">{t.contact.location}</p>
          </div>
          <div className="contact-links">
            {t.contact.cv ? (
              <a className="btn btn-primary" href={t.contact.cv.href}>
                {t.contact.cv.label}
              </a>
            ) : null}
            {t.contact.links.map((l) => (
              <a
                className="btn btn-ghost"
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
