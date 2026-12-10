import { Routes } from '@angular/router';
import { Landing } from './pages/landing';
import { Login } from './pages/login';
import { TeacherPage } from './pages/teacher';
import { StudentPage } from './pages/student';

export const routes: Routes = [
  { path: '', component: Landing, title: 'المفتاح — منصة الدروس والاختبارات' },
  { path: 'login', component: Login, title: 'دخول · المفتاح' },
  { path: 'teacher', component: TeacherPage, title: 'لوحة المدرس · المفتاح' },
  { path: 'student', component: StudentPage, title: 'دروس الطالب · المفتاح' },
  { path: '**', redirectTo: '' },
];
