import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  errorMessage = signal('');
  successMessage = signal('');

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      const { name, email, password, confirmPassword } = this.registerForm.value;
      const result = this.authService.register(name, email, password, confirmPassword);
      if (result.success) {
        this.successMessage.set('Registration successful! Please login.');
        this.errorMessage.set('');
        setTimeout(() => this.router.navigate(['/login']), 1500);
      } else {
        this.errorMessage.set(result.error || 'Registration failed');
        this.successMessage.set('');
      }
    } else {
      this.errorMessage.set('Please fill all fields correctly');
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}

