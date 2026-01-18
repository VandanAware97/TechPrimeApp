import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { ProjectListServices } from '../services/project-list-services';
import { ProjectListComponent } from '../project-component/project-component.dto';
import { project_list } from './project_list.dto';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-list',
  imports: [RouterLink,MatTableModule,FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './project-list.html',
  changeDetection:ChangeDetectionStrategy.OnPush,
  styleUrl: './project-list.css',
})
export class ProjectList implements OnInit {
  projects=signal<any[]>([]);
  searchTerms=signal('');
  sortColumn = signal<string>('theme');
 constructor(private cd:ChangeDetectorRef){
  //this.showProject();
 }
  ngOnInit(): void {
   this.showProject();
  }


proj:ProjectListServices=inject(ProjectListServices);
plist:project_list[]=[];
errorMsg!:any;

 showProject(){
  return this.proj.getproject_list().subscribe((data: any) => {
      // Ensure data is the array itself, not wrapped in another array
      // If your API returns { data: [...] }, use data.data
      this.projects.set(data); 
      
      // If you still need this.plist for other things:
      this.plist = data; 
      
      console.log('Data loaded:', data);
  },
  (error:any)=>{
    console.log(error.message)
    this.errorMsg=error.message;
  }
);
}

//updating status 
updateStatus(id:number , newStatus:string){
  this.proj.updateStatus(id,newStatus).subscribe(()=>{
    this.projects.update(project=>
      project.map(p=>p.id==id?{p,status:newStatus}:p)
    );
  },
    (error:any)=>{
    console.log(error.message)
    this.errorMsg=error.message;
  }
)
}
filteredProjects = computed(() => {
    let list = this.projects();

    if (!Array.isArray(list)) {
    return [];
  }

    //search projects
 const search = this.searchTerms().toLowerCase();
if(search){
  list=list.filter(p=>Object.values(p).some(val=>String(val).toLowerCase().includes(search)))
}


const column = this.sortColumn(); // e.g., 'status' or 'location'
  
  list.sort((a: any, b: any) => {
    const valA = String(a[column] || '').toLowerCase();
    const valB = String(b[column] || '').toLowerCase();
    return valA.localeCompare(valB);
  });
return list;
  }
);

trackById(index: number, item: any) {
  return item.id;
}
}
