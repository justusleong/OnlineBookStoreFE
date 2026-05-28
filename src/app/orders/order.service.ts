import { Injectable, signal } from '@angular/core';
import { CartService, type CartItem } from '../cart/cart.service';

import { BookService, type Book } from '../books/book.service';

export interface Order {
  id: number;
  orderId: string;
  date: Date;
  status: 'Pending' | 'Paid' | 'Shipped' | 'Delivered';
  total: number;
  items: { book: Book; quantity: number }[];
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  orders = signal<Order[]>([]);

  placeOrder(items: CartItem[], shipping: any) {
    const newOrder: Order = {
      id: this.orders().length + 1,
      orderId: 'ORD' + Date.now(),
      date: new Date(),
      status: 'Pending',
      total: items.reduce((sum, item) => sum + (item.book.price * item.quantity), 0),
      items: items.map(item => ({ book: item.book, quantity: item.quantity }))
    };
    this.orders.update(orders => [newOrder, ...orders]);
  }

  getOrdersForUser() {
    return this.orders();
  }
}

