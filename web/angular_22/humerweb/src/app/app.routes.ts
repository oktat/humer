import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent) },
    { path: 'employee', loadComponent: () => import('./employee/employee.component').then(m => m.EmployeeComponent) },
    { path: 'project', loadComponent: () => import('./project/project.component').then(m => m.ProjectComponent) },
    { path: 'position', loadComponent: () => import('./position/position.component').then(m => m.PositionComponent) },
];
