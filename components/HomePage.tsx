import { Fragment, type CSSProperties } from "react";
import { content } from "@/data/content";
import { projects, titleOf } from "@/data/projects";
import { paths, sectionIds, site, stageIds, type Locale } from "@/data/site";
import { build, buildDate } from "@/lib/build";
import { fill } from "@/lib/format";
import ContactGate from "./ContactGate";
import Deck from "./Deck";
import Experience from "./Experience";
import LangDot from "./LangDot";
import OtherProjects from "./OtherProjects";
import ProjectMedia from "./ProjectMedia";
import SkillTrace, { type TracedArea } from "./SkillTrace";
import StatusIcon from "./StatusIcon";
import TopBar from "./TopBar";
import HeroStrip from "./selftest/HeroStrip";
import PipelinePanel from "./selftest/PipelinePanel";
import SelfTestProvider from "./selftest/SelfTestProvider";

// Strona główna w obu językach. Komponent serwerowy: cała treść trafia do
// statycznego HTML-a, JavaScript dostają tylko części interaktywne.
export default function HomePage({ locale }: { locale: Locale }) {
  const c = content[locale];
  const ids = sectionIds[locale];
  const other: Locale = locale === "pl" ? "en" : "pl";
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const logHref = `#${ids.pipeline}`;

  // Ślad narzędzi: najpierw praca i nagrody, potem projekty z GitHuba.
  const where = (tool: string) => {
    const key = tool.toLowerCase();
    const fromWork = c.experience.entries
      .filter((e) => e.tools?.some((t) => t.toLowerCase() === key))
      .map((e) => e.short ?? e.org ?? e.title);
    const fromProjects = projects
      .filter((p) => p.tech.some((t) => t.toLowerCase() === key))
      .map((p) =>
        p.slug === "lukaszjanicki-dev" ? c.projects.thisSite : titleOf(p, locale),
      );
    return [...new Set([...fromWork, ...fromProjects])];
  };
  const areas: TracedArea[] = c.skills.areas.map((a) => ({
    stage: a.stage,
    title: a.title,
    text: a.text,
    tools: a.tools.map((name) => ({ name, where: where(name) })),
  }));
  const allTools = c.skills.areas.flatMap((a) => a.tools);

  const nav = [
    { id: ids.about, label: c.nav.about },
    { id: ids.experience, label: c.nav.experience },
    { id: ids.projects, label: c.nav.projects },
    { id: ids.skills, label: c.nav.skills },
    { id: ids.contact, label: c.nav.contact },
  ];

  return (
    <SelfTestProvider
      t={c.selftest}
      locale={locale}
      lang={c.htmlLang}
      commit={build.sha || null}
    >
      <a href="#main" className="skip-link">
        {c.skip}
      </a>

      <TopBar
        brand={site.name}
        homeHref="#top"
        items={nav}
        labels={{ nav: c.nav.label, menu: c.nav.menu, close: c.nav.close }}
        lang={{
          href: paths[other],
          short: c.langSwitch.short,
          label: c.langSwitch.label,
          hrefLang: other,
        }}
        consoleNote={`${c.hero.status}: ${site.email}`}
      />

      <main id="main">
        <div className="stack">
          <section className="hero" id="top" aria-labelledby="hero-name">
            <div className="hero-in wrap">
              <p className="hero-status">
                <span className="pulse" aria-hidden="true" />
                <span>{c.hero.status}</span>
                <span className="hero-place">{c.hero.place}</span>
              </p>
              <h1 id="hero-name" className="hero-name">
                <span className="hn">Łukasz</span>{" "}
                <span className="hn">Janicki</span>
              </h1>
              <div className="hero-foot">
                <p className="hero-role">{c.hero.role}</p>
                <div className="hero-text">
                  <p className="hero-lead">{c.hero.lead}</p>
                  <p className="hero-cta">
                    <a className="btn btn--gold" href={`mailto:${site.email}`}>
                      {c.hero.ctaMail}
                    </a>
                    <a
                      className="btn btn--line"
                      href={site.linkedin}
                      target="_blank"
                      rel="noopener"
                    >
                      LinkedIn
                    </a>
                    <a
                      className="btn btn--line"
                      href={site.github}
                      target="_blank"
                      rel="noopener"
                    >
                      GitHub
                    </a>
                  </p>
                </div>
              </div>
              <HeroStrip logHref={logHref} />
            </div>
          </section>

          <div className="sheet">
            <div className="band" role="region" aria-label={c.hero.band}>
              <ul className="band-track">
                {allTools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <ul className="band-track" aria-hidden="true">
                {allTools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <section
              id={ids.about}
              className="sec"
              aria-labelledby={`${ids.about}-h`}
            >
              <div className="wrap">
                <header className="sec-head">
                  <h2 id={`${ids.about}-h`} className="sec-title">
                    {c.about.title}
                  </h2>
                </header>
                <p className="statement">
                  {c.about.paragraphs[0].split(" ").map((w, i) => (
                    <Fragment key={i}>
                      <span className="w" style={{ "--i": i } as CSSProperties}>
                        {w}
                      </span>{" "}
                    </Fragment>
                  ))}
                </p>
                <div className="about-grid">
                  <div className="prose">
                    {c.about.paragraphs.slice(1).map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                  <div className="want">
                    <h3 className="sub">{c.about.wantTitle}</h3>
                    <dl className="spec">
                      {c.about.want.map((w) => (
                        <div key={w.key} className="spec-row">
                          <dt>{w.key}</dt>
                          <dd>{w.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </section>

            <Experience c={c.experience} id={ids.experience} />

            <section
              id={ids.projects}
              className="sec"
              aria-labelledby={`${ids.projects}-h`}
            >
              <div className="wrap">
                <header className="sec-head">
                  <h2 id={`${ids.projects}-h`} className="sec-title">
                    {c.projects.title}
                  </h2>
                  <p className="sec-intro">{c.projects.intro}</p>
                </header>

                <Deck className="feats">
                  {featured.map((p, i) => (
                    <li
                      key={p.slug}
                      className="feat"
                      style={{ "--i": i } as CSSProperties}
                    >
                      <article
                        className="feat-card"
                        aria-labelledby={`p-${p.slug}`}
                      >
                        <div className="feat-text">
                          <p className="feat-lang">
                            <LangDot lang={p.lang} />
                            {p.lang}
                            {p.team ? `, ${c.projects.team}` : null}
                          </p>
                          <h3 id={`p-${p.slug}`} className="feat-title">
                            {titleOf(p, locale)}
                          </h3>
                          <p className="feat-summary">{p.summary[locale]}</p>
                          {p.desc ? (
                            <p className="feat-desc">{p.desc[locale]}</p>
                          ) : null}
                          <div className="feat-pipe">
                            <h4 className="feat-pipe-title">
                              {c.projects.stagesTitle}
                            </h4>
                            <ol aria-label={c.projects.pipelineLabel}>
                              {stageIds.map((id) => {
                                const stage = p.stages?.[id];
                                return (
                                  <li
                                    key={id}
                                    className="fp"
                                    data-has={stage ? true : undefined}
                                  >
                                    <StatusIcon
                                      status={stage ? "passed" : "skipped"}
                                      small
                                    />
                                    <span className="fp-name">{id}</span>
                                    <span className="fp-val">
                                      {stage
                                        ? stage[locale]
                                        : c.projects.stageMissing}
                                    </span>
                                  </li>
                                );
                              })}
                            </ol>
                          </div>
                          <ul
                            className="tags"
                            aria-label={c.projects.techLabel}
                          >
                            {p.tech.map((t) => (
                              <li key={t}>{t}</li>
                            ))}
                          </ul>
                          <p className="feat-links">
                            <a
                              className="btn btn--ink"
                              href={p.link}
                              target="_blank"
                              rel="noopener"
                            >
                              {c.projects.code}
                              <span className="sr-only"> {titleOf(p, locale)}</span>
                            </a>
                            {p.live ? (
                              <a
                                className="btn btn--line-ink"
                                href={p.live}
                                target="_blank"
                                rel="noopener"
                              >
                                {c.projects.live}
                                <span className="sr-only"> {titleOf(p, locale)}</span>
                              </a>
                            ) : null}
                          </p>
                        </div>
                        <ProjectMedia
                          slug={p.slug}
                          locale={locale}
                          logHref={logHref}
                        />
                      </article>
                    </li>
                  ))}
                </Deck>

                <OtherProjects
                  projects={rest.map((p) => ({
                    slug: p.slug,
                    title: titleOf(p, locale),
                    lang: p.lang,
                    summary: p.summary[locale],
                    link: p.link,
                    live: p.live,
                    team: p.team,
                  }))}
                  labels={{
                    title: c.projects.othersTitle,
                    filterLabel: c.projects.filterLabel,
                    all: c.projects.filterAll,
                    live: c.projects.live,
                    team: c.projects.team,
                    code: c.projects.code,
                  }}
                />
              </div>
            </section>

            <section
              id={ids.pipeline}
              className="sec sec--dark"
              data-tone="dark"
              aria-labelledby={`${ids.pipeline}-h`}
            >
              <div className="wrap pipe-grid">
                <header className="pipe-head">
                  <h2
                    id={`${ids.pipeline}-h`}
                    className="sec-title sec-title--md"
                  >
                    {c.selftest.title}
                  </h2>
                  <p className="sec-intro">{c.selftest.intro}</p>
                </header>
                <PipelinePanel />
              </div>
            </section>

            <section
              id={ids.skills}
              className="sec"
              aria-labelledby={`${ids.skills}-h`}
            >
              <div className="wrap">
                <header className="sec-head">
                  <h2 id={`${ids.skills}-h`} className="sec-title">
                    {c.skills.title}
                  </h2>
                  <p className="sec-intro">{c.skills.intro}</p>
                </header>
                <SkillTrace
                  areas={areas}
                  idle={c.skills.traceIdle}
                  none={c.skills.traceNone}
                />
              </div>
            </section>
          </div>
        </div>

        <section
          id={ids.contact}
          className="contact"
          aria-labelledby={`${ids.contact}-h`}
        >
          <div className="wrap">
            <h2 id={`${ids.contact}-h`} className="contact-title">
              {c.contact.title}
            </h2>
            <p className="contact-text">{c.contact.text}</p>
            <ContactGate
              email={site.email}
              labels={{
                gateWaiting: c.contact.gateWaiting,
                gateDone: c.contact.gateDone,
                copy: c.contact.copy,
                copied: c.contact.copied,
                copyFailed: c.contact.copyFailed,
              }}
            />
            <dl className="contact-list">
              <div>
                <dt>{c.contact.phone}</dt>
                <dd>
                  <a href={site.phoneHref}>{site.phone}</a>
                </dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a href={site.linkedin} target="_blank" rel="noopener">
                    {site.linkedinHandle}
                  </a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={site.github} target="_blank" rel="noopener">
                    {site.githubHandle}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-in">
          <p className="footer-build">
            {build.sha && build.commitUrl ? (
              <a href={build.commitUrl} target="_blank" rel="noopener">
                {fill(c.footer.build, {
                  sha: build.sha,
                  date: buildDate(locale),
                })}
              </a>
            ) : (
              <span>{c.footer.buildLocal}</span>
            )}
            <a href={site.repo} target="_blank" rel="noopener">
              {c.footer.source}
            </a>
            <a href={paths[other]} hrefLang={other} lang={other}>
              {c.langSwitch.full}
            </a>
            <span className="footer-copy">© 2026 Łukasz Janicki</span>
          </p>
          <p className="footer-rodo">{c.footer.rodo}</p>
        </div>
      </footer>
    </SelfTestProvider>
  );
}
