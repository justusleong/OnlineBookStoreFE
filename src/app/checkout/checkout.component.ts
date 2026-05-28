import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../cart/cart.service';
import { OrderService } from '../orders/order.service';
import { AuthService } from '../auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent {
  cartService = inject(CartService);
  orderService = inject(OrderService);
  authService = inject(AuthService);
  router = inject(Router);

  get items() { return this.cartService.items; }
  get total() { return this.cartService.totalPrice; }

  shippingForm = {
    name: '',
    address: '',
    city: '',
    zip: ''
  };

  isValid() {
    return this.authService.isLoggedIn() && this.items().length > 0 && 
           !!this.shippingForm.name && !!this.shippingForm.address && !!this.shippingForm.city && !!this.shippingForm.zip;
  }

  onSubmit() {
    if (this.isValid()) {
      this.orderService.placeOrder(this.items(), this.shippingForm);
      this.cartService.clear();
      this.router.navigate(['/payment']);
    }
  }
}

