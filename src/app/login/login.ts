import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginServices } from '../services/login-services';
import { ProjectListServices } from '../services/project-list-services';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
loginform!:FormGroup;
submitted = false;
// strongPasswordPattern = '(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\\d$@$!%*?&].{8,}';
constructor (private mybuilder:FormBuilder , private loginservice:LoginServices , private projectServices:ProjectListServices){
this.loginform=this.mybuilder.group({
  email:['',[Validators.required,Validators.email]],
  password:['',[Validators.required]]
})
 this.projectServices.getproject_list().subscribe((data:any)=>{
  this.projectServices.setProjects(data);
})
}

// Getter for easy access to form fields in HTML
get f() { return this.loginform.controls; }

get email(){
  return this.loginform.get('email');
}
get password(){
  return this.loginform.get('password');
}

onSubmit(): void {
    this.submitted = true;

    if (this.loginform.invalid) {
      return;
    }

    // Pass the form values to your auth service
    this.loginservice.login(this.loginform.value).subscribe();
   
  }

  hidePassword = true; // State for password visibility

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

}
