import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../../../services/login.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone:true,
  imports:[ReactiveFormsModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm!:FormGroup;
  selectedRole:string='Student';
 roles = [
    {
      name: 'Student',
      icon: '🎓',
      description: 'Practice lessons and improve speed math skills.'
    },
    {
      name: 'Teacher',
      icon: '👩‍🏫',
      description: 'Manage classes and monitor student performance.'
    },
    {
      name: 'Parent',
      icon: '👨‍👩‍👧',
      description: 'Track child progress and attendance reports.'
    },
    {
      name: 'Admin',
      icon: '⚙️',
      description: 'Manage platform settings and subscriptions.'
    }];
    constructor(public fb:FormBuilder,public loginService:LoginService,private router : Router){
      this.loginForm=this.fb.group({
        email:['',Validators.required],
        password:['',Validators.required]
      })
    }
    selectRole(role:string){
      this.selectedRole=role;
    }
    onLogin(){
      if(this.loginForm.valid){
        const body = 
          {
            'username': this.loginForm.value.email,
          password:this.loginForm.value.password
        //  "username": "KavyaPujarla",
        //   "password": "Kavya@123"
}
        
        this.loginService.loginUser(body).subscribe(res=>{
          localStorage.setItem('access_token',res.access_token);
          localStorage.setItem('role',res.role);
          if (res.role === 'teacher') {
             this.router.navigate(['/teacher']);
          }

          if (res.role === 'parent') {
           this.router.navigate(['/parent']);
          }

          if (res.role === 'admin') {
              this.router.navigate(['/admin']);
            }
          if (res.role === 'student') {
              this.router.navigate(['/student']);
            }
        })
      }
    }
}
