import { Component, signal, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService, type Book, type Category } from './book.service';
import { RouterModule } from '@angular/router';
import { CartService } from '../cart/cart.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class BookListComponent {
private bookService = inject(BookService);
  private cartService = inject(CartService);
  searchQuery = signal('');
  selectedCategory = signal(0);
  books = this.bookService.filteredBooks;
  categories: Category[] = [];

  constructor() {
    this.categories = this.bookService.categories();
    effect(() => {
      // Auto search/filter on signal change
      if (this.searchQuery()) this.bookService.search(this.searchQuery());
      this.bookService.filterByCategory(this.selectedCategory());
    });
  }

  onSearch() {
    this.bookService.search(this.searchQuery());
  }

  onCategoryChange() {
    this.bookService.filterByCategory(this.selectedCategory());
  }

  addToCart(book: Book) {
    this.cartService.addToCart(book);
  }
}


