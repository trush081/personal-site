import Row from './Row';
import type { Course } from '@/data/resume/courses';

const sorted = (courses: Course[]) => [...courses].sort((a, b) => (
  b.university.localeCompare(a.university) || a.number.localeCompare(b.number)
));

const Courses = ({ data = [] }: { data?: Course[] }) => (
  <section id="courses">
    <h2>Selected Courses</h2>
    <div className="rows-compact">
      {sorted(data).map((course) => (
        <Row key={course.title} label={course.number}>
          <p><a href={course.link}>{course.title}</a></p>
        </Row>
      ))}
    </div>
  </section>
);

export default Courses;
