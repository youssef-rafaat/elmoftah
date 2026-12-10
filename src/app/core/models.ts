export interface Teacher {
  name: string;
  title: string;
  subject: string;
  grade: string;
  phone: string;
  platformName: string;
}

export interface Student {
  id: string;
  name: string;
  phone: string;
  code: string;
  grade: string;
  active: boolean;
  createdAt: string;
}

export interface Question {
  id: string;
  text: string;
  choices: string[];
  correct: number;
}

export type AttemptKind = 'quiz' | 'homework';

export interface Lesson {
  id: string;
  unit: string;
  title: string;
  youtubeId: string;
  description: string;
  quiz: Question[];
  homework: Question[];
}

export interface Submission {
  id: string;
  studentId: string;
  lessonId: string;
  kind: AttemptKind;
  answers: number[];
  score: number;
  total: number;
  submittedAt: string;
}
