import type { Metadata } from 'next';
import dayjs from 'dayjs';

import Main from '@/components/Template/Main';
import ProjectItem from '@/components/Projects/ProjectItem';
import { getContent, getPublicApps } from '@/lib/content';
import fallback from '@/data/projects';

export const metadata: Metadata = {
  title: 'Projects',
  description: "Learn about Trenton Rush's projects.",
};

const Projects = async () => {
  const [data, apps] = await Promise.all([getContent('projects', fallback), getPublicApps()]);

  return (
    <Main
      title="Projects"
      intro={<p>Some random applications and projects that I&apos;ve worked on</p>}
      id="projects"
    >
      <div className="projects">
        {data.map((p) => (
          <ProjectItem
            key={p.title}
            title={p.title}
            description={p.desc}
            href={p.link}
            image={p.image}
            date={p.date && dayjs(p.date).format('MMMM, YYYY')}
          />
        ))}
        {apps.map((app) => (
          <ProjectItem
            key={app.slug}
            title={app.name}
            description={app.description}
            href={app.kind === 'internal' ? `/dashboard/apps/${app.slug}` : app.url ?? undefined}
            image={app.icon_url}
          />
        ))}
      </div>
      {data.length === 0 && apps.length === 0 && <p>New projects are on the way. Check back soon!</p>}
    </Main>
  );
};

export default Projects;
