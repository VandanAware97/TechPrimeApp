import { RouterModule, Routes } from '@angular/router';
import { Login } from './login/login';
import { ProjectComponent } from './project-component/project-component';
import { ProjectList } from './project-list/project-list';
import { NgModule } from '@angular/core';


export const routes: Routes = [
    {path:'',component:Login},
    {path:'login',component:Login},
    {path:'create_project',component:ProjectComponent},
    {path:'project_list',component:ProjectList}
]

