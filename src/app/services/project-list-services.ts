import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { ProjectListComponent } from '../project-component/project-component.dto';
import { BehaviorSubject, catchError, Observable, throwError } from 'rxjs';
import { ProjectList } from '../project-list/project-list';
import { project_list } from '../project-list/project_list.dto';

@Injectable({
  providedIn: 'root',
})
export class ProjectListServices {
 url:string="http://localhost:3000/project_list";

 private projectsSource = new BehaviorSubject<any[]>([]); // Your list of projects
  project$ = this.projectsSource.asObservable();
  setProjects(projects: any[]) {
  this.projectsSource.next(projects);}

updateProjects(newList: any[]) {
    this.projectsSource.next(newList);
  }

 constructor(private http:HttpClient){

 }

 getproject_list():Observable<any[]>{
  return this.http.get<any[]>(this.url).pipe(
    catchError(this.errorHandler)
  );
 }

 saveProject(p:ProjectListComponent):Observable<any>{
  return this.http.post(this.url,p).pipe(
    catchError(this.errorHandler)
  );
  
 }

 updateStatus(id:number,status:string):Observable<any>{
  return this.http.patch<ProjectList>(`${this.url}/${id}`,{status}).pipe(catchError(this.errorHandler));
 }
  errorHandler(error:any){
    let errorMessege =''
    if(error.error instanceof ErrorEvent){
     errorMessege=error.error.message;
    }
    else{
     errorMessege= `Error Code: ${error.status}\nMessage: ${error.message}`
    }
    console.log(errorMessege);
    return throwError(()=>new Error(errorMessege));
   }

  //  private projectSubject= new BehaviorSubject<project_list[]>([]);
  //  project$ = this.projectSubject.asObservable();

  //  refreshProjects(){
  //   this.http.get<project_list[]>('/project-list/project_list').subscribe(data=>{
  //     this.projectSubject.next(data);
  //   })
  //  }
}
