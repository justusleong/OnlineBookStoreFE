import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../core/api.config';

export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  stock: number;
  categoryId: number;
  imageUrl: string;
  description?: string;
}

export interface Category {
  id: number;
  name: string;
}

type ApiBook = {
  id: number;
  title: string;
  author: string;
  price: number;
  stock: number;
  categoryId: number;
  coverImageUrl?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  description?: string | null;
};

type ApiCategory = { id: number; name: string };

@Injectable({ providedIn: 'root' })
export class BookService {
  private http = inject(HttpClient);

  books = signal<Book[]>([]);
  categories = signal<Category[]>([]);

  filteredBooks = computed(() => this.books());

  private searchQuery = '';
  private selectedCategoryId = 0;

  constructor() {
    this.loadCategories();
    this.loadBooks();
  }

  refreshBooks(): void {
    this.loadBooks();
  }

  private bookRequestFromForm(data: {
    title: string;
    author: string;
    description?: string | null;
    price: number;
    stock: number;
    categoryId: number;
  }) {
    // Backend expects BookRequestDto as JSON in multipart "book" part.
    return {
      title: data.title,
      author: data.author,
      description: data.description ?? null,
      price: data.price,
      stock: data.stock,
      categoryId: data.categoryId
    };
  }

  private buildMultipartBook(data: {
    title: string;
    author: string;
    description?: string | null;
    price: number;
    stock: number;
    categoryId: number;
  }, coverImage?: File | null): FormData {
    const form = new FormData();
    const bookDto = this.bookRequestFromForm(data);
    form.append('book', new Blob([JSON.stringify(bookDto)], { type: 'application/json' }));
    if (coverImage) {
      form.append('coverImage', coverImage);
    }
    return form;
  }

  createBook(data: {
    title: string;
    author: string;
    description?: string | null;
    price: number;
    stock: number;
    categoryId: number;
  }, coverImage?: File | null) {
    return this.http.post<ApiBook>(`${API_BASE_URL}/api/books`, this.buildMultipartBook(data, coverImage));
  }

  updateBook(id: number, data: {
    title: string;
    author: string;
    description?: string | null;
    price: number;
    stock: number;
    categoryId: number;
  }, coverImage?: File | null) {
    return this.http.put<ApiBook>(`${API_BASE_URL}/api/books/${id}`, this.buildMultipartBook(data, coverImage));
  }

  deleteBook(id: number) {
    return this.http.delete<void>(`${API_BASE_URL}/api/books/${id}`);
  }

  private applyFilters() {
    const query = this.searchQuery.trim().toLowerCase();
    const categoryId = this.selectedCategoryId;

    let items = this.books();

    // Since books() already contains the last loaded set, filters should be applied on the source.
    // Easiest approach: refetch from backend for search/category in this demo is expensive,
    // so we keep an in-memory copy.
    // (We’ll store it as _allBooks.)
  }

  private _allBooks: Book[] = [];

  private recomputeView() {
    const query = this.searchQuery.trim().toLowerCase();
    const categoryId = this.selectedCategoryId;

    let items = this._allBooks;

    if (categoryId !== 0) {
      items = items.filter(b => b.categoryId === categoryId);
    }

    if (query) {
      items = items.filter(
        b => b.title.toLowerCase().includes(query) || (b.author?.toLowerCase().includes(query) ?? false)
      );
    }

    this.books.set(items);
  }

  private loadBooks() {
    this.http.get<ApiBook[]>(`${API_BASE_URL}/api/books`).subscribe({
      next: (res) => {
        const mapped = (res ?? []).map(b => ({
          id: b.id,
          title: b.title,
          author: b.author,
          price: b.price,
          stock: b.stock,
          categoryId: b.categoryId,
          description: b.description ?? undefined,
          imageUrl: b.coverImageUrl ?? ''
        } satisfies Book));

        this._allBooks = mapped;
        this.recomputeView();
      },
      error: () => {
        this._allBooks = [];
        this.recomputeView();
      }
    });
  }

  private loadCategories() {
    this.http.get<ApiCategory[]>(`${API_BASE_URL}/api/categories`).subscribe({
      next: (res) => {
        const mapped = (res ?? []).map(c => ({ id: c.id, name: c.name } satisfies Category));
        this.categories.set(mapped);
      },
      error: () => this.categories.set([])
    });
  }

  getBookById(id: number): Book | undefined {
    return this._allBooks.find(b => b.id === id);
  }

  search(query: string): void {
    this.searchQuery = query;
    this.recomputeView();
  }

  filterByCategory(categoryId: number): void {
    this.selectedCategoryId = categoryId;
    this.recomputeView();
  }
}

