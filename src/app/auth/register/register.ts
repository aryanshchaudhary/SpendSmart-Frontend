import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {

  user = {
    name:'',
    email:'',
    password:''
  };

  constructor(
    private auth:AuthService,
    private router:Router
  ){}

  register(){
    this.auth.register(this.user).subscribe(() => {
      alert("Registration Successful");
      this.router.navigate(['/login']);
    });
  }
}
