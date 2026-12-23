import Row from './Row';
import type { Position } from '@/data/resume/positions';

const Experience = ({ data = [] }: { data?: Position[] }) => (
  <section id="experience">
    <h2>Experience</h2>
    {data.map((job) => (
      <Row key={`${job.company}-${job.daterange}`} label={job.daterange}>
        <h3>{job.position}</h3>
        <p>{job.link ? <a href={job.link}>{job.company}</a> : job.company}</p>
        <ul>
          {job.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </Row>
    ))}
  </section>
);

export default Experience;
