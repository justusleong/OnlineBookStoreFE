import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

interface User {
  id: number;
  name: string;
  email: string;
  password: string; // In prod, hash this
  role: 'user' | 'admin';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);

  private mockUsers: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', password: 'password123', role: 'admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', password: 'password123', role: 'user' }
  ];

  loggedInUser = signal<User | null>(null);
  isLoggedIn = signal(false);

  role = signal<User['role'] | null>(null);

  isAdmin() {
    return this.role() === 'admin';
  }

  register(name: string, email: string, password: string, confirmPassword: string): { success: boolean; error?: string } {
    if (this.mockUsers.some(u => u.email === email)) {
      return { success: false, error: 'Email already exists' };
    }
    if (password !== confirmPassword) {
      return { success: false, error: 'Passwords do not match' };
    }
    const newUser: User = { id: Date.now(), name, email, password, role: 'user' };

    this.mockUsers.push(newUser);
    return { success: true };
  }

  login(email: string, password: string): { success: boolean; error?: string } {
    const user = this.mockUsers.find(u => u.email === email && u.password === password);
    if (!user) {
      return { success: false, error: 'Invalid credentials' };
    }
    this.loggedInUser.set(user);
    this.role.set(user.role);
    this.isLoggedIn.set(true);

    return { success: true };
  }

  logout() {
    this.loggedInUser.set(null);
    this.role.set(null);
    this.isLoggedIn.set(false);
    this.router.navigate(['/books']);
  }
}


