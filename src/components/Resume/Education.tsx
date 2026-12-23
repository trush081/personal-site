import Row from './Row';
import type { Degree } from '@/data/resume/degrees';

const Education = ({ data = [] }: { data?: Degree[] }) => (
  <section id="education">
    <h2>Education</h2>
    {data.map((degree) => (
      <Row key={degree.school} label={degree.year}>
        <h3>{degree.degree}</h3>
        <p><a href={degree.link}>{degree.school}</a></p>
      </Row>
    ))}
  </section>
);

export default Education;
