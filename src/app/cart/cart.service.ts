import { Injectable, signal, computed } from '@angular/core';
import { BookService, type Book } from '../books/book.service';

export interface CartItem {
  book: Book;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  items = signal<CartItem[]>([]);

  totalItems = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  totalPrice = computed(() => this.items().reduce((sum, item) => sum + (item.book.price * item.quantity), 0));

  addToCart(book: Book) {
    const current = this.items();
    const existing = current.find(item => item.book.id === book.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.set([...current, { book, quantity: 1 }]);
    }
  }

  updateQuantity(bookId: number, quantity: number) {
    if (quantity <= 0) {
      this.remove(bookId);
      return;
    }
    const current = this.items();
    const item = current.find(item => item.book.id === bookId);
    if (item) {
      item.quantity = quantity;
      this.items.set([...current]);
    }
  }

  remove(bookId: number) {
    this.items.set(this.items().filter(item => item.book.id !== bookId));
  }

  clear() {
    this.items.set([]);
  }
}

