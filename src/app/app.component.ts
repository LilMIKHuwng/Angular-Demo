import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CartService } from './cart.service';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'my-angular-app';
  totalItems: number = 0;
  private cartSubscription: Subscription = new Subscription();

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.updateCartCount();
    // Subscribe to cart changes for real-time updates
    this.cartSubscription = this.cartService
      .getCartObservable()
      .subscribe(() => {
        this.updateCartCount();
      });
  }

  ngOnDestroy(): void {
    this.cartSubscription.unsubscribe();
  }

  updateCartCount(): void {
    this.totalItems = this.cartService.getTotalItems();
  }
}
