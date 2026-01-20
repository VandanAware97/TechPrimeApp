import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { LoginServices } from '../services/login-services';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forgot-password',
  imports: [FormsModule,CommonModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword {
userData = {
    email: '',
    newPassword: '',
    confirmPassword: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

 onReset() {
  const email = this.userData.email;
  const newPassword = this.userData.newPassword;

  if (this.userData.newPassword !== this.userData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

  // 1. Find the user by email
  this.http.get<any[]>(`http://localhost:3000/login_details?email=${email}`)
    .subscribe(users => {
      if (users.length > 0) {
        const user = users[0]; // This is the existing user object
        
        // 2. Update ONLY the password on that specific object
        user.password = newPassword;

        // 3. Use PUT to update the record at its specific ID
        this.http.put(`http://localhost:3000/login_details/${user.id}`, user)
          .subscribe({
            next: () => {
              alert('Password updated successfully!');
              this.router.navigate(['/login']);
            },
            error: () => alert('Error updating password.')
          });
      } else {
        alert('Email not found in our records.');
      }
    });
}
}
