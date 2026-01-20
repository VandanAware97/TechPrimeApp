import { RouterModule, Routes } from '@angular/router';
import { Login } from './login/login';
import { ProjectComponent } from './project-component/project-component';
import { ProjectList } from './project-list/project-list';
import { NgModule } from '@angular/core';
import { authGuard } from './auth.guard';
import { DashboardComponent } from './dashboard-component/dashboard-component';
import { ForgotPassword } from './forgot-password/forgot-password';


export const routes: Routes = [
    {path:'',component:Login},
    {path:'login',component:Login},
    {path:'create_project',component:ProjectComponent,canActivate: [authGuard]},
    {path:'project_list',component:ProjectList,canActivate: [authGuard]},
    {path:'dashboard',component:DashboardComponent,canActivate:[authGuard]},
    {path:'forgot-password',component:ForgotPassword},
    {path:'**',component:Login}
]

