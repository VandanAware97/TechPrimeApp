import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
loginform!:FormGroup;
// strongPasswordPattern = '(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\\d$@$!%*?&].{8,}';
constructor (private router:Router,private mybuilder:FormBuilder){
this.loginform=this.mybuilder.group({
  email:['',[Validators.required,Validators.email]],
  password:['',[Validators.required]]
})
}

get email(){
  return this.loginform.get('email');
}
get password(){
  return this.loginform.get('password');
}

login(){
  this.router.navigate(['create_project']);
}
}
