import { Component, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth/auth.service';

type ViewUser = { id: number; name: string; email: string; role: 'user' | 'admin' };

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-users.component.html',
  styleUrl: './manage-users.component.css'
})
export class AdminManageUsersComponent {
  private authService = inject(AuthService);

  // AuthService keeps mockUsers private; for this demo we expose via view by reading login/register lists is not possible.
  // We'll just show minimal info based on current session.
  // (Admin CRUD for real app would call backend.)

  canEdit = computed(() => this.authService.isAdmin());

  currentUser = computed(() => this.authService.loggedInUser());

  // Simple toggle helper: change role only in-memory for the logged in user.
  setMyRole(role: 'user' | 'admin') {
    if (!this.canEdit()) return;
    const user = this.authService.loggedInUser();
    if (!user) return;

    // We cannot mutate private mockUsers, but we can update current session role.
    // Replace session user object.
    (this.authService as any).loggedInUser.set({ ...user, role });
    (this.authService as any).role.set(role);
  }
  
   goBack() {
    window.history.back();
  }
}

