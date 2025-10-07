
export type Lesson = {
  id: string;
  title: string;
  duration: string;
  order: number;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  tutorName: string;
  lessons: Lesson[];
};

export type Enrollment = {
    userId: string;
    courseId: string;
    completedLessons: string[];
    lastAccessed: any; // Using `any` to accommodate Firestore ServerTimestamp
}

export const allCourses: Course[] = [
  {
    id: 'course-1',
    title: 'Introduction to Algebra',
    description: 'Learn the fundamentals of algebra, from variables to solving equations.',
    tutorName: 'Dr. Evelyn Reed',
    lessons: [
      { id: 'lesson-1-1', title: 'What is a Variable?', duration: '5 min', order: 1 },
      { id: 'lesson-1-2', title: 'Basic Operations', duration: '8 min', order: 2 },
      { id: 'lesson-1-3', title: 'Solving for X', duration: '12 min', order: 3 },
      { id: 'lesson-1-4', title: 'Inequalities', duration: '10 min', order: 4 },
    ],
  },
  {
    id: 'course-2',
    title: 'World War II History',
    description: 'A deep dive into the causes, major events, and consequences of WWII.',
    tutorName: 'Carlos Rivera',
    lessons: [
      { id: 'lesson-2-1', title: 'The Rise of Dictators', duration: '15 min', order: 1 },
      { id: 'lesson-2-2', title: 'The Invasion of Poland', duration: '10 min', order: 2 },
      { id: 'lesson-2-3', title: 'The Pacific Theater', duration: '20 min', order: 3 },
      { id: 'lesson-2-4', title: 'The Holocaust', duration: '18 min', order: 4 },
      { id: 'lesson-2-5', title: 'The Aftermath and Cold War', duration: '22 min', order: 5 },
    ],
  },
  {
    id: 'course-3',
    title: 'Beginner Python Programming',
    description: 'Start your journey into coding with Python, one of the most popular languages.',
    tutorName: 'Mei Lin',
    lessons: [
      { id: 'lesson-3-1', title: 'Setting up Your Environment', duration: '7 min', order: 1 },
      { id: 'lesson-3-2', title: 'Data Types and Variables', duration: '15 min', order: 2 },
      { id: 'lesson-3-3', title: 'Loops and Conditionals', duration: '20 min', order: 3 },
      { id: 'lesson-3-4', title: 'Your First Function', duration: '15 min', order: 4 },
    ],
  },
];


// This mock data simulates that user "user_1" is enrolled in two courses.
export const enrollments: Enrollment[] = [
    {
        userId: "user_1",
        courseId: "course-1",
        completedLessons: ["lesson-1-1", "lesson-1-2"],
        lastAccessed: new Date(),
    },
    {
        userId: "user_1",
        courseId: "course-2",
        completedLessons: ["lesson-2-1", "lesson-2-2", "lesson-2-3", "lesson-2-4", "lesson-2-5"],
        lastAccessed: new Date(Date.now() - 86400000), // 1 day ago
    }
]

    