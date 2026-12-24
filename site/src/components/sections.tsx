import * as c from '@/data/content';
import type { Experience, LabEntry, Logo, Project, Tag } from '@/data/content';
import { withCount } from '@/lib/text';
import { Drawing, Energy, Filter, Porthole, TurbineMark, Window } from './art';
import { ContactValve } from './contact-valve';
import { DegreeGauge } from './degree-gauge';
import { Header } from './header';
import { HeroName } from './hero-name';

export type Ground = 'mint' | 'pale' | 'sky';

/** Logo scaled to fit a box. The name next to it is text, so alt is empty. */
export function LogoMark({ logo, h, w = h }: { logo: Logo; h: number; w?: number }) {
  const k = Math.min(h / logo.height, w / logo.width);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="logo" src={logo.src} alt="" width={Math.round(logo.width * k)} height={Math.round(logo.height * k)} loading="lazy" />
  );
}

const pairs = <T,>(list: T[]) => Array.from({ length: Math.ceil(list.length / 2) }, (_, i) => list.slice(i * 2, i * 2 + 2));

export function Hero() {
  const { before, cloud, after } = c.hero.intro;
  return (
    <section className="hero mint">
      <Header />
      <div className="wrap hero-stage">
        <h1 className="sr-only">{c.profile.name}</h1>
        <HeroName />
        <p className="hero-intro">
          {before}{' '}
          <span className="cloud">
            {cloud}
            <svg viewBox="-12 -12 220 54" preserveAspectRatio="none" aria-hidden="true">
              <path d={`M0,0${'a13.7,13.7 0 0 1 24.5,0'.repeat(8)}${'a8.4,8.4 0 0 1 0,15'.repeat(2)}${'a13.7,13.7 0 0 1 -24.5,0'.repeat(8)}${'a8.4,8.4 0 0 1 0,-15'.repeat(2)}`} fill="none" stroke="var(--ink)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            </svg>
          </span>{' '}
          {after}
        </p>
        <ul className="badges">
          {c.hero.badges.map((b) => (
            <li key={b.lines[0]}>
              {b.logo ? <LogoMark logo={b.logo} h={44} w={46} /> : <TurbineMark />}
              <span>{b.lines[0]}<br />{b.lines[1]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** One large drawing beside its text. */
export function FeatureSection({ job, ground, id, afterRow }: { job: Experience; ground: Ground; id?: string; afterRow?: boolean }) {
  const Art = job.art === 'energy' ? Energy : Filter;
  return (
    <section id={id} className={ground}>
      <div className={`wrap wrap-right split-filter ${afterRow ? 'after-row' : ''}`}>
        <div className="filter-text">
          <h2>{job.role}</h2>
          <div className="job-head">
            {job.logo && <LogoMark logo={job.logo} h={60} w={116} />}
            <p><b>{job.org}</b><br />{job.period}</p>
          </div>
          <p>{job.summary}</p>
          {job.more && <p>{job.more}</p>}
        </div>
        <Art label={job.artLabel} />
      </div>
    </section>
  );
}

export function JobsSection({ jobs, ground, id }: { jobs: Experience[]; ground: Ground; id?: string }) {
  return (
    <section id={id} className={ground}>
      <div className="wrap wrap-both rows">
        {pairs(jobs).map((row) => (
          <div className="row" data-pipe="row" data-count={row.length} key={row[0].role}>
            {row.map((job) => (
              <article className="cell" key={job.role}>
                <Drawing art={job.art} />
                <div className="cell-text">
                  <h2 className="h3">{job.role}</h2>
                  <div className="job">
                    {job.logo && <span className="logo-plate"><LogoMark logo={job.logo} h={60} w={104} /></span>}
                    <div>
                      <p><b>{job.org}</b></p>
                      <p>{job.period}</p>
                      <p>{job.summary}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function LabSection({ entries, ground }: { entries: LabEntry[]; ground: Ground }) {
  return (
    <section id="laboratory" className={ground}>
      <div className="wrap wrap-both">
        <div className="lab-head">
          <h2>{c.lab.heading}</h2>
          <p>{withCount(c.lab.intro, entries.length)}</p>
        </div>
        <div className="rows lab-rows">
          {pairs(entries).map((row) => (
            <div className="row" data-pipe="row" data-dir="ltr" data-count={row.length} key={row[0].title}>
              {row.map((entry) => (
                <article className="cell" key={entry.title}>
                  <Drawing art={entry.art} />
                  <div className="cell-text">
                    <h3>{entries.indexOf(entry) + 1}. {entry.title}</h3>
                    <p>{entry.date}</p>
                    <dl>
                      <div><dt>The question</dt><dd>{entry.question}</dd></div>
                      <div><dt>Method</dt><dd>{entry.did}</dd></div>
                      {entry.result && <div><dt>Results</dt><dd>{entry.result}</dd></div>}
                      <div><dt>Why it matters</dt><dd>{entry.matters}</dd></div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Projects take turns: the pipe runs left to right, then right to left. */
export function ProjectSection({ project, index, ground, id }: { project: Project; index: number; ground: Ground; id?: string }) {
  const side = index % 2 ? 'right' : 'left';
  return (
    <section id={id} className={ground} data-pipe="lane" data-side={side}>
      <div className={`wrap ${side === 'left' ? 'wrap-left' : 'wrap-right'} split`}>
        <h2>{project.kind}: {project.title}</h2>
        <div className="project-text">
          <p>{project.description}</p>
          <p>Built with {project.tech.join(', ')}.</p>
          {project.link && <p><a className="button button-ink" href={project.link.href}>{project.link.label}</a></p>}
        </div>
      </div>
      <ul className="wrap stages" data-pipe="row">
        {project.stages ? (
          project.stages.map((s) => (
            <li key={s.name}><Window icon={s.icon} /><p><b>{s.name}</b><br />{s.does}</p></li>
          ))
        ) : (
          <li><Window /><p><b>{project.title}</b><br />built in {project.year}</p></li>
        )}
      </ul>
    </section>
  );
}

export function SkillsSection({ ground }: { ground: Ground }) {
  const { heading, intro, groups } = c.skills;
  return (
    <section id="skills" className={ground} data-pipe="lane" data-side="left">
      <div className="wrap wrap-both skills" data-pipe="manifold">
        <div>
          <h2>{withCount(heading, groups.length)}</h2>
          <p>{intro}</p>
        </div>
        <div data-riser="" />
        <ul>
          {groups.map((g) => (
            <li key={g.group}>
              <h3 data-tap="">{g.group}</h3>
              <p>{g.items.join(', ')}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TagSection({ id, list, ground, side, big }: { id: string; list: { heading: string; intro: string; entries: Tag[] }; ground: Ground; side?: 'right'; big?: boolean }) {
  return (
    <section id={id} className={ground} {...(side && { 'data-pipe': 'lane', 'data-side': side })}>
      <div className={`wrap ${side ? 'wrap-right' : 'wrap-both'} split`}>
        <h2>{list.heading}</h2>
        <p>{withCount(list.intro, list.entries.length)}</p>
      </div>
      <ul className={`wrap wrap-both tags ${big ? 'tags-big' : ''}`} data-pipe="row">
        {list.entries.map((t) => (
          <li key={`${t.name} ${t.issuer} ${t.year}`} data-slot="tag">
            <div className="tag" data-body="">
              <div className="tag-logo">{t.logo ? <LogoMark logo={t.logo} h={big ? 76 : 48} w={big ? 290 : 120} /> : <span className="tag-issuer" aria-hidden="true">{t.issuer}</span>}</div>
              <div className="tag-text">
                <h3>{t.name}</h3>
                <p>{t.issuer}, {t.year}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const CertificationsSection = ({ ground }: { ground: Ground }) => (
  <TagSection id="certifications" list={c.certifications} ground={ground} side="right" />
);
export const HackathonsSection = ({ ground }: { ground: Ground }) => (
  <TagSection id="hackathons" list={c.hackathons} ground={ground} big />
);

export function AboutSection({ ground }: { ground: Ground }) {
  return (
    <section id="about" className={ground}>
      <div className="wrap about">
        <Porthole />
        <div>
          <h2>{c.about.heading}</h2>
          <dl>
            {c.about.entries.map((e) => (
              <div key={e.q}><dt>{e.q}</dt><dd>{e.a}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

const monthName = (v: string) => new Date(`${v}-01T00:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export function EducationSection({ ground }: { ground: Ground }) {
  const e = c.education;
  return (
    <section id="education" className={ground}>
      <div className="wrap education">
        <div className="education-head">
          <div>
            <h2>{e.heading}</h2>
            <p>{e.degree}<br />{monthName(e.start)} to {monthName(e.end)}</p>
          </div>
          <LogoMark logo={e.logo} h={110} w={112} />
        </div>
        <DegreeGauge start={e.start} end={e.end} builtAt={Date.now()} />
        <ul className="memberships">
          {c.memberships.map((m) => (
            <li key={m.org}>
              <div className="member-logo">{m.logo && <LogoMark logo={m.logo} h={56} w={240} />}</div>
              <p><b>{m.org}</b><br />{m.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="ink">
      <div className="wrap contact">
        <div>
          <h2>{c.contact.heading}</h2>
          <p>{c.contact.blurb}</p>
          <p className="buttons">
            <a className="button button-valve" href={`mailto:${c.profile.email}`}>Email me</a>
            <a className="button button-white" href={c.profile.resumeUrl}>Download CV</a>
          </p>
        </div>
        <ContactValve />
      </div>
    </section>
  );
}

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, '');

export function Footer({ above }: { above: Ground | 'ink' }) {
  const { email, linkedin, github } = c.profile;
  return (
    <footer className={`footer ${above}`}>
      <svg className="wave" data-pipe="end" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,20Q90,2 180,20T360,20T540,20T730,20T900,20T1080,20T1260,20T1440,20V40H0Z" fill="var(--pipe)" />
      </svg>
      <div className="footer-body">
        <div className="wrap footer-grid">
          <ul>
            <li><a href={`mailto:${email}`}>{email}</a></li>
            <li><a href={linkedin}>{bare(linkedin)}</a></li>
            <li><a href={github}>{bare(github)}</a></li>
          </ul>
          <dl className="title-block">
            {c.titleBlock.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </div>
    </footer>
  );
}
