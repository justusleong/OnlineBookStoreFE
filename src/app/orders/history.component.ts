import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService, type Order } from './order.service';
import { inject } from '@angular/core';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.component.html',
  styleUrl: './history.component.css'
})
export class OrderHistoryComponent {
  orderService = inject(OrderService);
  orders = this.orderService.getOrdersForUser();
}

