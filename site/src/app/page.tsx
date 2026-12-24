import type { ReactNode } from 'react';
import { Pipeline } from '@/components/pipeline';
import {
  AboutSection,
  CertificationsSection,
  ContactSection,
  EducationSection,
  FeatureSection,
  Footer,
  type Ground,
  HackathonsSection,
  Hero,
  JobsSection,
  LabSection,
  ProjectSection,
  SkillsSection,
} from '@/components/sections';
import { certifications, experience, type Experience, hackathons, lab, projects } from '@/data/content';

const isFeature = (job: Experience) => job.art === 'filter' || job.art === 'energy';

/** An entry with a large drawing gets a section to itself. Other neighbours share one. */
function groupJobs(jobs: Experience[]) {
  const groups: Experience[][] = [];
  jobs.forEach((job, i) => {
    if (!isFeature(job) && i > 0 && !isFeature(jobs[i - 1])) groups[groups.length - 1].push(job);
    else groups.push([job]);
  });
  return groups;
}

const GROUNDS: Ground[] = ['pale', 'sky', 'mint'];

export default function Home() {
  const sections: ReactNode[] = [];
  let last: Ground = 'mint'; // the hero
  // Uses the wanted ground unless the section above already has it.
  const add = (want: Ground, draw: (ground: Ground) => ReactNode) => {
    last = want === last ? GROUNDS[(GROUNDS.indexOf(want) + 1) % 3] : want;
    sections.push(draw(last));
  };

  // Engineering roles first, then the laboratory work, then everything else.
  const addJobs = (jobs: Experience[], key: string, first: boolean, belowLab: boolean) =>
    groupJobs(jobs).forEach((group, i) => {
      const id = first && i === 0 ? 'experience' : undefined;
      if (isFeature(group[0])) {
        add('pale', (g) => <FeatureSection key={`${key}-${i}`} job={group[0]} ground={g} id={id} afterRow={belowLab && i === 0} />);
      } else add('sky', (g) => <JobsSection key={`${key}-${i}`} jobs={group} ground={g} id={id} />);
    });
  const engineering = experience.filter((job) => job.engineering);
  const others = experience.filter((job) => !job.engineering);
  addJobs(engineering, 'engineering', true, false);
  if (lab.entries.length) add('sky', (g) => <LabSection key="lab" entries={lab.entries} ground={g} />);
  addJobs(others, 'job', engineering.length === 0, lab.entries.length > 0);
  projects.forEach((p, i) =>
    add('mint', (g) => <ProjectSection key={p.slug} project={p} index={i} ground={g} id={i === 0 ? 'projects' : undefined} />),
  );
  add('sky', (g) => <SkillsSection key="skills" ground={g} />);
  if (certifications.entries.length) add('pale', (g) => <CertificationsSection key="certifications" ground={g} />);
  if (hackathons.entries.length) add('mint', (g) => <HackathonsSection key="hackathons" ground={g} />);
  add('sky', (g) => <AboutSection key="about" ground={g} />);
  add('pale', (g) => <EducationSection key="education" ground={g} />);

  return (
    <Pipeline>
      <main>
        <Hero />
        {sections}
        <ContactSection />
      </main>
      <Footer above="ink" />
    </Pipeline>
  );
}
