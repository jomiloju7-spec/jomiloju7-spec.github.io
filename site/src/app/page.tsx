import type { ReactNode } from 'react';
import { Pipeline } from '@/components/pipeline';
import {
  AboutSection,
  CertificationsSection,
  ContactSection,
  EducationSection,
  FilterSection,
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

/** A `filter` entry gets a section to itself. Neighbours without one share a section. */
function groupJobs(jobs: Experience[]) {
  const groups: Experience[][] = [];
  jobs.forEach((job, i) => {
    if (job.art !== 'filter' && i > 0 && jobs[i - 1].art !== 'filter') groups[groups.length - 1].push(job);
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

  groupJobs(experience).forEach((group, i) => {
    const id = i === 0 ? 'experience' : undefined;
    if (group[0].art === 'filter') add('pale', (g) => <FilterSection key={`job-${i}`} job={group[0]} ground={g} id={id} />);
    else add('sky', (g) => <JobsSection key={`job-${i}`} jobs={group} ground={g} id={id} />);
  });
  if (lab.entries.length) add('pale', (g) => <LabSection key="lab" entries={lab.entries} ground={g} />);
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
