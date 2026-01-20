import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ProjectListComponent } from './project-component.dto';
import { ProjectListServices } from '../services/project-list-services';

@Component({
  selector: 'app-project-component',
  imports: [RouterLink,CommonModule,ReactiveFormsModule,RouterLinkActive],
  templateUrl: './project-component.html',
  styleUrl: './project-component.css',
})
export class ProjectComponent {
  status:string="Registered"
  create_project!:FormGroup;
  project:ProjectListComponent=new ProjectListComponent();

constructor (private router:Router,private mybuilder:FormBuilder){
  this.create_project=this.mybuilder.group({
    theme:['',[Validators.required,Validators.minLength(5)]],
    reason:['',Validators.required],
    type:['',Validators.required],
    division:['',Validators.required],
    category:['',Validators.required],
    priority:['',Validators.required],
    department:['',Validators.required],
    start_date:['',Validators.required],
    end_date:['',Validators.required],
    location:['',Validators.required],
    status:['Running']
  })

}
get theme(){
  return this.create_project.get('theme')
}
get reason(){
  return this.create_project.get('reason')
}
get type(){
  return this.create_project.get('type')
}
get division(){
  return this.create_project.get('division')
}
get category(){
  return this.create_project.get('category')
}
get priority(){
  return this.create_project.get('priority')
}
get department(){
  return this.create_project.get('department')
}
get start_date(){
  return this.create_project.get('start_date')
}
get end_date(){
  return this.create_project.get('end_date')
}
get location(){
  return this.create_project.get('location')
}
prev(){
  this.router.navigate(['login'])
}
projectServices:ProjectListServices=inject(ProjectListServices);

// addProject(){
//   this.router.navigate(['/project_list']);
// }
addProject(){
this.project=this.create_project.value;
this.projectServices.saveProject(this.project).subscribe((data:any)=>{
  alert("Project Added");
  this.projectServices.setProjects(data);
  this.router.navigate(['/project_list']);

})
}


}
