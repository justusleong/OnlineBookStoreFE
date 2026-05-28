import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService, type CartItem } from './cart.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  cartService = inject(CartService);
  items = this.cartService.items;
  totalPrice = this.cartService.totalPrice;

  updateQuantity(item: CartItem, quantity: number) {
    this.cartService.updateQuantity(item.book.id, quantity);
  }

  removeItem(item: CartItem) {
    this.cartService.remove(item.book.id);
  }
}

