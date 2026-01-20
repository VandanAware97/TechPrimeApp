import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, tap } from 'rxjs';
import { Login } from '../login/login';

@Injectable({
  providedIn: 'root',
})
export class LoginServices {
  currentUser = signal<any>(null);
  url:string="http://localhost:3000/login_details";
  constructor (private http:HttpClient, private router:Router){

  }

 login(credentials: any) {
    return this.http.get<any[]>(this.url).pipe(
      tap(users => {
        const user = users.find(u => 
          u.email === credentials.email && u.password === credentials.password
        );

        if (user) {
          this.currentUser.set(user);
          localStorage.setItem('user', JSON.stringify(user));
          this.router.navigate(['/dashboard']); // Redirect after login
        } else {
          alert('Invalid Credentials');
        }
      })
    );
  }

}
