import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage = signal('');

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      const result = this.authService.login(email, password);
      if (result.success) {
        // Route admins to admin dashboard, users to normal home.
        this.router.navigate(this.authService.isAdmin() ? ['/admin'] : ['/books']);
      } else {
        this.errorMessage.set(result.error || 'Login failed');
      }
    } else {
      this.errorMessage.set('Please fill all fields correctly');
    }
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}

