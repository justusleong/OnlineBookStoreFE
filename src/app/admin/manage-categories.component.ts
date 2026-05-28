import { Component, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService, type Category } from '../books/book.service';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-admin-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-categories.component.html',
  styleUrl: './manage-categories.component.css'
})
export class AdminManageCategoriesComponent {
  private bookService = inject(BookService);
  private authService = inject(AuthService);

  categories = this.bookService.categories;

  mode: 'create' | 'edit' = 'create';
  editingId: number | null = null;

  form = {
    name: ''
  };

  error = signal('');
  success = signal('');

  canEdit = computed(() => this.authService.isAdmin());

  resetForm() {
    this.mode = 'create';
    this.editingId = null;
    this.form = { name: '' };
    this.error.set('');
    this.success.set('');
  }

  startEdit(cat: Category) {
    this.mode = 'edit';
    this.editingId = cat.id;
    this.form.name = cat.name;
    this.error.set('');
    this.success.set('');
  }

  validate(): string | null {
    const name = this.form.name.trim();
    if (!name) return 'Category name is required';

    const lower = name.toLowerCase();
    const exists = this.categories()
      .some(c => c.name.toLowerCase() === lower && c.id !== this.editingId);

    if (exists) return 'Category already exists';

    return null;
  }

  upsert() {
    if (!this.canEdit()) {
      this.error.set('Unauthorized');
      return;
    }

    const validationError = this.validate();
    if (validationError) {
      this.error.set(validationError);
      return;
    }

    const name = this.form.name.trim();
    const current = this.categories();

    if (this.mode === 'create') {
      const newId = current.length ? Math.max(...current.map(c => c.id)) + 1 : 1;
      const newCat: Category = { id: newId, name };
      this.categories.set([newCat, ...current]);
      this.success.set('Category added');
      this.resetForm();
      return;
    }

    if (this.mode === 'edit' && this.editingId != null) {
      this.categories.set(current.map(c => (c.id === this.editingId ? { ...c, name } : c)));
      this.success.set('Category updated');
      this.resetForm();
    }
  }

  delete(cat: Category) {
    if (!this.canEdit()) {
      this.error.set('Unauthorized');
      return;
    }

    this.categories.set(this.categories().filter(c => c.id !== cat.id));
    this.success.set('Category deleted');
    if (this.editingId === cat.id) this.resetForm();
  }
  
  goBack() {
    window.history.back();
  }
}


