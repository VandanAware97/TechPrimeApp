import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, effect, inject, OnInit, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ProjectListServices } from '../services/project-list-services';
import { ProjectListComponent } from '../project-component/project-component.dto';
import { project_list } from './project_list.dto';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-list',
  imports: [RouterLink,MatTableModule,FormsModule,ReactiveFormsModule,CommonModule,RouterLinkActive],
  templateUrl: './project-list.html',
  changeDetection:ChangeDetectionStrategy.OnPush,
  styleUrl: './project-list.css',
})
export class ProjectList implements OnInit {
  projects=signal<project_list[]>([]);
  searchTerms=signal('');
  sortColumn = signal<string>('theme');
  sortDirection = signal<'asc' | 'desc'>('asc');

pagedProjects = computed<project_list[]>(() => {

  const filtered = this.filteredProjects();
  
  console.log('STEP 2: Pagination triggered', { 
    filteredCount: filtered.length, 
    firstItem: filtered[0]?.theme 
  });


  const list = this.filteredProjects() || [];
  const start = (this.currentPage - 1) * this.itemsPerPage;
  const end = start + this.itemsPerPage;
  return list.slice(start, end);
});

totalPages = computed(() => {
  return Math.ceil(this.filteredProjects().length / this.itemsPerPage) || 1;
});
  // pagedProjects: any[] = []; // Projects displayed on current page
  currentPage: any = 1;
  itemsPerPage: number = 10;
  // totalPages: number = 0;
proj:ProjectListServices=inject(ProjectListServices);
plist:project_list[]=[];
errorMsg!:any;
 constructor(private cd:ChangeDetectorRef, private projectService:ProjectListServices){
  //this.showProject();
  effect(() => {
      const data = this.projects();
      console.log('Signal changed, updating service with:', data.length);
      this.projectService.setProjects(data);
    });
 }
  ngOnInit(): void {
  this.proj.getproject_list().subscribe((data) => {
    this.projects.set(data)});
   // this.projectService.setProjects(this.projects());
  }




 showProject(){
  return this.proj.getproject_list().subscribe((data: any) => {
      // Ensure data is the array itself, not wrapped in another array
      // If your API returns { data: [...] }, use data.data
    this.projects.set(data); 
      
      // If you still need this.plist for other things:
      this.plist = data; 
      
      console.log('Data loaded:', data);

     // this.totalPages=Math.ceil(this.projects.length/this.itemsPerPage);
      this.setPage(1);
  },
  (error:any)=>{
    console.log(error.message)
    this.errorMsg=error.message;
  }
);
}

setPage(page: number) {
    if (page < 1 || page > this.totalPages()) return;
    
    this.currentPage = page;
    const startIndex = (page - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    
    // Slice the array to show only 10 records
   // this.pagedProjects = this.projects().slice(startIndex, endIndex);
  }

//updating status 
updateStatus(id:any , newStatus:string){
  this.proj.updateStatus(id,newStatus).subscribe(()=>{
    this.projects.update(project=>
      project.map(p=>p.id==id?{p,status:newStatus}:p)
    );
     this.showProject();
  },
    (error:any)=>{
    console.log(error.message)
    this.errorMsg=error.message;
  }
)
}
filteredProjects = computed<project_list[]>(() => {
    let rawData = this.projects() || [] ;
     const search = this.searchTerms().toLowerCase();
    let list=rawData.filter(p=>Object.values(p).some(val=>String(val).toLowerCase().includes(search)))
   
    if (!Array.isArray(list)) {
    return [];
  }

    //search projects

// if(search){
//   list=list.filter(p=>Object.values(p).some(val=>String(val).toLowerCase().includes(search)))
// }

const raw = this.projects();
const col = this.sortColumn();
  const dir = this.sortDirection();

  // console.log('STEP 1: Filtering/Sorting triggered', { col, dir, total: raw.length });
  // list=[...raw];

  list.sort((a: any, b:any) => {
    const valA = a[col]?? '';
    const valB = b[col]?? '';
let comparison = 0;
    if (typeof valA === 'string' && typeof valB === 'string') {
      comparison = valA.localeCompare(valB);
    } else {
      comparison = valA > valB ? 1 : valA < valB ? -1 : 0;
    }

    return dir === 'asc' ? comparison : -comparison;
  });
return list;
  }
);

// Function to trigger sorting from HTML
toggleSort(column: any) {
  if (this.sortColumn() === column) {
    // If same column, toggle direction
    this.sortDirection.set(this.sortDirection() === 'asc' ? 'desc' : 'asc');
  } else {
    // New column, default to ascending
    this.sortColumn.set(column);
    this.sortDirection.set('asc');
  }
}

onSearchChange(event: any) {
  const value = event.target.value;
  this.searchTerms.set(value);
  this.currentPage.set(1); // Reset to page 1 during search
}

trackById(index: number, item: any) {
  return item.id;
}
}
