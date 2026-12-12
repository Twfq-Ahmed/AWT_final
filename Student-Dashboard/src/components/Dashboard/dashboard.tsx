import { students } from '../../data/students-data';
import StudentCard from '../StudentCard/StudentCard';

export default function Dashboard() {
  return (
    <div>
      <h1>Student Dashboard</h1>
      <section>
        {students.map((student) => (
          <StudentCard key={student.id} {...student}></StudentCard>
        ))}
      </section>
    </div>
  );
}
