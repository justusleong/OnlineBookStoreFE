import { Component, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService, type Order } from '../orders/order.service';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-orders.component.html',
  styleUrl: './manage-orders.component.css'
})
export class AdminManageOrdersComponent {
  private orderService = inject(OrderService);
  private authService = inject(AuthService);

  orders = this.orderService.orders;

  statusOptions: Order['status'][] = ['Pending', 'Paid', 'Shipped', 'Delivered'];

  canEdit = computed(() => this.authService.isAdmin());

  updateStatus(order: Order, newStatus: Order['status']) {
    if (!this.canEdit()) return;
    const next = this.orders().map(o => (o.id === order.id ? { ...o, status: newStatus } : o));
    this.orderService.orders.set(next);
  }

  goBack() {
    window.history.back();
  }
  
}

