import './CourseTag.css';

export type CourseColor = 'lavender' | 'teal' | 'sand';

interface CourseTagProps {
  courseName: string;
  color: CourseColor;
}

export default function CourseTag({ courseName, color }: CourseTagProps) {
  return (
    <span className={`course-tag course-tag--${color}`}>{courseName}</span>
  );
}
