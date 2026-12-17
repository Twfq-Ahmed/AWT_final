import type { StudentCardProps } from '../../type/student-type';
import './StudentCard.css';

export default function StudentCard({
  name,
  id,
  avatar,
  cgpa,
  major,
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
    </article>
  );
}
