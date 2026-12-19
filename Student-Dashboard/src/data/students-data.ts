import type { StudentCardProps } from '../type/student-type';

export const students: StudentCardProps[] = [
  {
    name: 'Tawfique Ahmed',
    id: '22-46502-1',
    avatar: '',
    cgpa: 3.44,
    major: 'Software Engineering',
    courses: [
      'Advanced Programming in Web Technology',
      'Advanced Programming with .NET',
      'Software Quality and Testing',
    ],
  },
  {
    name: 'Mr Tom',
    id: '22-11111-1',
    avatar: '/mr-tom-avatar.jpg',
    cgpa: 3.44,
    major: 'Information Systems',
    courses: [
      'Management Information System',
      'Enterprise Resourse Planning',
      'Human Computer Interaction',
    ],
  },
  {
    name: 'Bruce Wayne',
    id: '22-22222-1',
    avatar: '/bruce-wayne-avatar.jpg',
    cgpa: 4.0,
    major: 'Computer Engineering',
    courses: [
      'Basic Mechanical Engineering',
      'Industrial Electronics, Drives & Instrumentation',
      'Robotics Engineering',
    ],
  },
  {
    name: 'Jensen Huang',
    id: '22-33333-1',
    avatar: '/jensen-huang-avatar.jpg',
    cgpa: 4.0,
    major: 'Computational Theory',
    courses: [
      'Computer Science Mathematics',
      'Basic Graph Theory',
      'Advanced Algorithm Techniques',
    ],
  },
];
