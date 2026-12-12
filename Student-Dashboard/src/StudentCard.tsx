type Student = {
  name: string;
  id: string;
  //   avatar: string;
  cgpa: number;
  major: string;
};

const stu1: Student = {
  name: 'Student-1',
  id: '22-12345-1',
  cgpa: 4.0,
  major: 'Software Engineering',
};

export default function StudentCard() {
  return (
    <div>
      <p>Student Name: {stu1.name}</p>
      <p>Student Id: {stu1.id}</p>
      {/* <image>Student Avatar</image> */}
      <p>CGPA: {stu1.cgpa}</p>
      <p>Major: {stu1.major}</p>
    </div>
  );
}
