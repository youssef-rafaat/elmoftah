import { Routes } from '@angular/router';
import { Landing } from './pages/landing';
import { Login } from './pages/login';
import { TeacherPage } from './pages/teacher';
import { StudentPage } from './pages/student';

export const routes: Routes = [
  { path: '', component: Landing, title: 'منهاج — منصة المدرس والطالب' },
  { path: 'login', component: Login, title: 'دخول · منهاج' },
  { path: 'teacher', component: TeacherPage, title: 'لوحة المدرس · منهاج' },
  { path: 'student', component: StudentPage, title: 'دروس الطالب · منهاج' },
  { path: '**', redirectTo: '' },
];
