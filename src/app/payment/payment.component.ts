import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css'
})
export class PaymentComponent {
  router = inject(Router);

  cardDetails = {
    number: '',
    expiry: '',
    cvv: ''
  };
  message = signal('');

  formatExpiry(event: any) {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0,2) + '/' + value.substring(2,4);
    }
    event.target.value = value;
    this.cardDetails.expiry = value;
  }

  onPay() {
    // Mock payment processing
    setTimeout(() => {
      this.message.set('Payment successful! Thank you for your purchase.');
      setTimeout(() => this.router.navigate(['/orders']), 2000);
    }, 1500);
  }
}

