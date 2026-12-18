import TestRunHero from '@/components/TestRunHero'
import TopBar from '@/components/TopBar'
import OtherProjects from '@/components/OtherProjects'
import CopyEmail from '@/components/CopyEmail'
import LangDot from '@/components/LangDot'
import { about, facts, heroChecks, projects, site, skills, timeline, typeLabels } from '@/data/profile'

const featured = projects.filter(p => p.featured)
const rest = projects.filter(p => !p.featured)

function InlineList({ items, className, label }: { items: string[]; className?: string; label?: string }) {
  return (
    <ul className={`inline-list${className ? ` ${className}` : ''}`} aria-label={label}>
      {items.map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

// Komponent serwerowy: cała treść trafia do statycznego HTML-a przy buildzie.
// JavaScript dostają tylko interaktywne kawałki (hero, nawigacja, filtr, kopiowanie).
export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Przejdź do treści
      </a>

      <TopBar email={site.email} />
      <TestRunHero checks={heroChecks} email={site.email} github={site.github} />

      <main id="main">
        <section id="o-mnie" className="sec" aria-labelledby="o-mnie-h">
          <div className="sec-in sec-split">
            <h2 id="o-mnie-h" className="sec-title">
              O mnie
            </h2>
            <div className="sec-body">
              <div className="prose">
                {about.map((para, i) => (
                  <p key={i} className={i === 0 ? 'lead' : undefined}>
                    {para}
                  </p>
                ))}
              </div>

              <dl className="facts">
                {facts.map(f => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="sub">Czym pracuję</h3>
              <dl className="skills">
                {skills.map(g => (
                  <div key={g.name} className="skill-row">
                    <dt>{g.name}</dt>
                    <dd>
                      <InlineList items={g.items} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="doswiadczenie" className="sec" aria-labelledby="doswiadczenie-h">
          <div className="sec-in sec-split">
            <h2 id="doswiadczenie-h" className="sec-title">
              Doświadczenie
            </h2>
            <ol className="sec-body xp">
              {timeline.map(item => (
                <li key={item.title} className={`xp-item xp-item--${item.type}`}>
                  <div className="xp-when">
                    <time dateTime={item.start}>{item.period}</time>
                    <span className="xp-type">{typeLabels[item.type]}</span>
                  </div>
                  <div className="xp-what">
                    <h3 className="xp-title">{item.title}</h3>
                    <p className="xp-org">{item.org}</p>
                    <p className="xp-desc">{item.desc}</p>
                    {item.tools ? <InlineList items={item.tools} className="xp-tools" label="Narzędzia" /> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="projekty" className="sec" aria-labelledby="projekty-h">
          <div className="sec-in">
            <div className="sec-split">
              <h2 id="projekty-h" className="sec-title">
                Projekty
              </h2>
              <p className="sec-body sec-intro">
                Cztery, które pokazałbym na rozmowie, a pod nimi cała reszta z GitHuba. Przy każdym projekcie z testami
                automatycznymi piszę, ile ich jest i co sprawdzają.
              </p>
            </div>

            <ul className="featured">
              {featured.map(p => (
                <li key={p.slug} className="feat">
                  <article aria-labelledby={`p-${p.slug}`}>
                    <p className="feat-lang">
                      <LangDot lang={p.lang} />
                      {p.lang}
                    </p>
                    <h3 id={`p-${p.slug}`} className="feat-title">
                      {p.title}
                    </h3>
                    <p className="feat-summary">{p.summary}</p>
                    <p className="feat-desc">{p.desc}</p>
                    {p.tests ? (
                      <p className="feat-tests">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        <span>
                          <span className="sr-only">Testy: </span>
                          {p.tests}
                        </span>
                      </p>
                    ) : null}
                    <InlineList items={p.tech} className="feat-tech" label="Technologie" />
                    <p className="feat-links">
                      <a href={p.link} target="_blank" rel="noopener">
                        Kod<span className="sr-only"> projektu {p.title}</span>
                      </a>
                      {p.live ? (
                        <a href={p.live} target="_blank" rel="noopener">
                          Wersja na żywo<span className="sr-only"> {p.title}</span>
                        </a>
                      ) : null}
                    </p>
                  </article>
                </li>
              ))}
            </ul>

            <OtherProjects projects={rest} />
          </div>
        </section>

        <section id="kontakt" className="sec sec--contact" aria-labelledby="kontakt-h">
          <div className="sec-in">
            <h2 id="kontakt-h" className="sec-title">
              Kontakt
            </h2>
            <p className="contact-lead">
              Najszybciej odpowiadam na maila. Chętnie pogadam o pracy w testach, automatyzacji albo o projekcie, który
              trzeba sprawdzić, zanim pójdzie na produkcję.
            </p>

            <div className="mail-row">
              <a href={`mailto:${site.email}`} className="mail">
                {site.email}
              </a>
              <CopyEmail email={site.email} />
            </div>

            <dl className="contact-list">
              <div>
                <dt>Telefon</dt>
                <dd>
                  <a href={site.phoneHref}>{site.phone}</a>
                </dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a href={site.linkedin} target="_blank" rel="noopener me">
                    {site.linkedinHandle}
                  </a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={site.github} target="_blank" rel="noopener me">
                    {site.githubHandle}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Lokalizacja</dt>
                <dd>{site.location}</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-in">
          <p>
            © 2026 Łukasz Janicki. Kod strony jest na{' '}
            <a href="https://github.com/Mafu2k/portofliO" target="_blank" rel="noopener">
              GitHubie
            </a>
            .
          </p>
          <p className="consent">
            Wyrażam zgodę na przetwarzanie moich danych osobowych dla potrzeb niezbędnych do realizacji procesu
            rekrutacji zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r.
            (RODO).
          </p>
        </div>
      </footer>
    </>
  )
}
