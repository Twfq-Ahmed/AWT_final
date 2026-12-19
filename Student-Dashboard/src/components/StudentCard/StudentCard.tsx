import type { StudentCardProps } from '../../type/student-type';
import CourseTag, { type CourseColor } from '../CourseTag/CourseTag';
import './StudentCard.css';

const courseColors: CourseColor[] = ['lavender', 'teal', 'sand'];

export default function StudentCard({
  name,
  id,
  avatar,
  cgpa,
  major,
  courses,
}: StudentCardProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return (
    <article className="student-card">
      <div className="student-identity">
        <div className="student-avatar">
          {avatar ? (
            <img src={avatar} alt={`${name}'s avatar`}></img>
          ) : (
            <span>{initials}</span>
          )}
        </div>
        <div className="student-info">
          <h2 className="student-name">{name}</h2>
          <p className="student-id">{id}</p>
        </div>
      </div>
      <dl className="student-details">
        <div className="student-major">
          <dt>Major</dt>
          <dd>{major}</dd>
        </div>

        <div className="student-grade">
          <dt>CGPA</dt>
          <dd>{cgpa.toFixed(2)}</dd>
        </div>
      </dl>

      <div className="student-courses">
        <h3 className="student-courses-label">Enrolled Courses</h3>

        <div className="student-course-list">
          {courses.map((course, index) => (
            <CourseTag
              key={course}
              courseName={course}
              color={courseColors[index % courseColors.length]}
            />
          ))}
        </div>
      </div>
    </article>
  );
}
