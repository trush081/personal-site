import type { Metadata } from 'next';

import Main from '@/components/Template/Main';
import Education from '@/components/Resume/Education';
import Experience from '@/components/Resume/Experience';
import Skills from '@/components/Resume/Skills';
import Courses from '@/components/Resume/Courses';
import References from '@/components/Resume/References';

import { getContent } from '@/lib/content';
import defaultCourses from '@/data/resume/courses';
import defaultDegrees from '@/data/resume/degrees';
import defaultPositions from '@/data/resume/positions';
import { skills as defaultSkills } from '@/data/resume/skills';

export const metadata: Metadata = {
  title: 'Resume',
  description: "Trenton Rush's Resume.",
};

const sections = [
  'Experience',
  'Skills',
  'Education',
  'Courses',
  'References',
];

const Resume = async () => {
  const [courses, degrees, positions, skills] = await Promise.all([
    getContent('courses', defaultCourses),
    getContent('degrees', defaultDegrees),
    getContent('positions', defaultPositions),
    getContent('skills', defaultSkills),
  ]);

  return (
    <Main
      title="Resume"
      id="resume"
      intro={(
        <nav className="page-links" aria-label="On this page">
          {sections.map((sec) => <a key={sec} href={`#${sec.toLowerCase()}`}>{sec}</a>)}
        </nav>
      )}
    >
      <Experience data={positions} />
      <Skills skills={skills} />
      <Education data={degrees} />
      <Courses data={courses} />
      <References />
    </Main>
  );
};

export default Resume;
