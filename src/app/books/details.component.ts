import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLinkWithHref } from '@angular/router';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService, type Book } from './book.service';
import { CartService } from '../cart/cart.service';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, RouterLinkWithHref],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class BookDetailsComponent {
  private route = inject(ActivatedRoute);
  private bookService = inject(BookService);
  private cartService = inject(CartService);
  private router = inject(Router);

  book = signal<Book | null>(null);
  error = signal('');

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const foundBook = this.bookService.getBookById(id);
    if (foundBook) {
      this.book.set(foundBook);
    } else {
      this.error.set('Book not found');
    }
  }

  addToCart(book: Book) {
    this.cartService.addToCart(book);
    this.router.navigate(['/cart']);
  }
}
