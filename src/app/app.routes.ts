import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';

export const routes: Routes = [
   {path:'',redirectTo:'login',pathMatch:'full'},
   {path:'login',component:LoginComponent},
   {
  path: 'student',
  loadChildren: () =>
    import('./features/Students/students/students.route')
    .then(m => m.StudentRoutes)
},
{
  path: 'parent',
  loadChildren: () =>
    import('./features/Parents/parents.route')
    .then(m => m.parentRoute)
},
{
  path: 'teacher',
  loadChildren: () =>
    import('./features/Teachers/teachers/teachers.route')
    .then(m => m.TeacherRoutes)
},
{
  path: 'admin',
  loadChildren: () =>
    import('./features/Admin/admin/admin.route')
    .then(m => m.AdminRoutes)
}

];
