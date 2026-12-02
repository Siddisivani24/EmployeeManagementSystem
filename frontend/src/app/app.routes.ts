import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard.component';
import { EmployeesComponent } from './pages/employees.component';
import { EmployeeFormComponent } from './pages/employee-form.component';
import { DepartmentsComponent } from './pages/departments.component';
import { EmployeeDetailsComponent } from './pages/employee-details.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', component: DashboardComponent, title: 'Dashboard | PeopleDesk' },
  { path: 'employees', component: EmployeesComponent, title: 'Employees | PeopleDesk' },
  { path: 'employees/add', component: EmployeeFormComponent, title: 'Add Employee | PeopleDesk' },
  { path: 'employees/edit/:id', component: EmployeeFormComponent, title: 'Edit Employee | PeopleDesk' },
  { path: 'employees/:id', component: EmployeeDetailsComponent, title: 'Employee Details | PeopleDesk' },
  { path: 'departments', component: DepartmentsComponent, title: 'Departments | PeopleDesk' },
  { path: '**', redirectTo: 'dashboard' }
];
