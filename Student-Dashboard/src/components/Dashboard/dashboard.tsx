import { students } from '../../data/students-data';
import StudentCard from '../StudentCard/StudentCard';
import './dashboard.css';

export default function Dashboard() {
  return (
    <main className="dashboard">
      <h1 className="dashboard-title">Student Dashboard</h1>

      <section className="student-grid" aria-label="Student directory">
        {students.map((student) => (
          <StudentCard key={student.id} {...student} />
        ))}
      </section>
    </main>
  );
}
