import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Pipeline } from '@/components/pipeline';
import { ProjectList } from '@/components/project-list';
import { Footer } from '@/components/sections';

export const metadata: Metadata = {
  title: 'Personal projects',
  description: 'Projects built by Oluwajomiloju Dare-Esan, with the tools behind each one.',
  alternates: { canonical: '/projects/' },
};

export default function ProjectsPage() {
  return (
    <Pipeline>
      <main className="projects-page mint">
        <Header />
        <div className="wrap wrap-right projects-head">
          <h1>Personal projects</h1>
          <p>Pick a tool to see the projects built with it.</p>
        </div>
        <ProjectList />
      </main>
      <Footer above="pale" />
    </Pipeline>
  );
}
