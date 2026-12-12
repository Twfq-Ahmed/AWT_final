import type { StudentCardProps } from '../../type/student-type';

export default function StudentCard({
  name,
  id,
  avatar,
  cgpa,
  major,
}: StudentCardProps) {
  return (
    <div>
      <div>
        <p>{avatar}</p>
        <h2>{name}</h2>
        <p>{major}</p>
        <span>ID: {id}</span>
        <span>CGPA: {cgpa.toFixed(2)}</span>
      </div>
    </div>
  );
}
