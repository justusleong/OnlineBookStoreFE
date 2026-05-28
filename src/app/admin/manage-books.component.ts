import { Component, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService, type Book, type Category } from '../books/book.service';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-admin-books',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-books.component.html',
  styleUrl: './manage-books.component.css'
})
export class AdminManageBooksComponent {
  private bookService = inject(BookService);
  private authService = inject(AuthService);

  books = this.bookService.books;
  categories: Category[] = this.bookService.categories();

  mode: 'create' | 'edit' = 'create';
  editingId: number | null = null;

  form = {
    title: '',
    author: '',
    price: '',
    stock: '',
    categoryId: 0,
    imageUrl: ''
  };

  selectedFile: File | null = null;
  imagePreviewUrl: string | null = null;

  error = signal('');
  success = signal('');

  canEdit = computed(() => this.authService.isAdmin());

  resetForm() {
    this.mode = 'create';
    this.editingId = null;
    this.form = { title: '', author: '', price: '', stock: '', categoryId: 0, imageUrl: '' };
    this.selectedFile = null;
    this.imagePreviewUrl = null;
    this.error.set('');
    this.success.set('');
  }

  startCreate() {
    this.resetForm();
  }

  startEdit(book: Book) {
    this.mode = 'edit';
    this.editingId = book.id;
    this.form = {
      title: book.title,
      author: book.author,
      price: String(book.price),
      stock: String(book.stock),
      categoryId: book.categoryId,
      imageUrl: book.imageUrl || ''
    };
    this.selectedFile = null;
    // If existing imageUrl is already a data url, show preview; otherwise leave preview blank.
    this.imagePreviewUrl = book.imageUrl?.startsWith('data:image/') ? book.imageUrl : null;
    this.error.set('');
    this.success.set('');
  }

  validate(): string | null {
    if (!this.form.title.trim()) return 'Title is required';
    if (!this.form.author.trim()) return 'Author is required';
    const price = Number(this.form.price);
    if (Number.isNaN(price) || price < 0) return 'Price must be a valid non-negative number';
    const stock = Number(this.form.stock);
    if (!Number.isInteger(stock) || stock < 0) return 'Stock must be a valid non-negative integer';
    if (this.form.categoryId === 0) return 'Please select a category';
    return null;
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;


    const file = input.files?.[0] ?? null;

    if (!file) {
      this.selectedFile = null;
      this.imagePreviewUrl = null;
      this.form.imageUrl = '';
      return;
    }

    // Keep it small to avoid exceeding varchar(500) after base64 encoding.
    // NOTE: base64 grows ~33%. Adjust if you have larger varchar or accept truncation.
    const maxBytes = 600; // allow larger images; may exceed varchar(500) after base64

    if (file.size > maxBytes) {
      this.error.set(`Image too large for varchar(500). Max ${maxBytes} bytes.`);
      this.selectedFile = null;
      this.imagePreviewUrl = null;
      this.form.imageUrl = '';
      return;
    }

    this.error.set('');
    this.selectedFile = file;

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      this.form.imageUrl = result;
      this.imagePreviewUrl = result;
    };
    reader.readAsDataURL(file);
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

    const title = this.form.title.trim();
    const author = this.form.author.trim();
    const price = Number(this.form.price);
    const stock = Math.floor(Number(this.form.stock));
    const categoryId = Number(this.form.categoryId);

    // Backend accepts image as multipart file (coverImage).
    // We also keep imageUrl for preview only; send file if provided.
    const coverImageFile = this.selectedFile;

    this.error.set('');

    if (this.mode === 'create') {
      this.bookService
        .createBook({ title, author, price, stock, categoryId, description: undefined }, coverImageFile)
        .subscribe({
          next: () => {
            this.success.set('Book added');
            this.resetForm();
            this.bookService.refreshBooks();
          },
          error: (err) => {
            this.error.set(err?.error?.message ?? 'Failed to add book');
          }
        });
      return;
    }

    if (this.mode === 'edit' && this.editingId != null) {
      const id = this.editingId;
      this.bookService
        .updateBook(id, { title, author, price, stock, categoryId, description: undefined }, coverImageFile)
        .subscribe({
          next: () => {
            this.success.set('Book updated');
            this.resetForm();
            this.bookService.refreshBooks();
          },
          error: (err) => {
            this.error.set(err?.error?.message ?? 'Failed to update book');
          }
        });
    }
  }

  delete(book: Book) {
    if (!this.canEdit()) {
      this.error.set('Unauthorized');
      return;
    }

    this.error.set('');
    this.bookService.deleteBook(book.id).subscribe({
      next: () => {
        this.success.set('Book deleted');
        if (this.editingId === book.id) this.resetForm();
        this.bookService.refreshBooks();
      },
      error: (err) => {
        this.error.set(err?.error?.message ?? 'Failed to delete book');
      }
    });
  }


  goBack() {
    window.history.back();
  }
}


