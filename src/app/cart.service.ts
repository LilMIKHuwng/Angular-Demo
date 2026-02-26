import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from './product';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartItems: { product: Product; quantity: number }[] = [];
  private isBrowser: boolean;
  private cartSubject = new BehaviorSubject<
    { product: Product; quantity: number }[]
  >([]);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.loadCartFromStorage();
    }
  }

  addToCart(product: Product): void {
    const existingItem = this.cartItems.find(
      (item) => item.product.id === product.id,
    );
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cartItems.push({ product, quantity: 1 });
    }
    if (this.isBrowser) {
      this.saveCartToStorage();
    }
    this.cartSubject.next(this.cartItems);
  }

  getCartItems(): { product: Product; quantity: number }[] {
    return this.cartItems;
  }

  removeFromCart(productId: number): void {
    this.cartItems = this.cartItems.filter(
      (item) => item.product.id !== productId,
    );
    if (this.isBrowser) {
      this.saveCartToStorage();
    }
    this.cartSubject.next(this.cartItems);
  }

  updateQuantity(productId: number, quantity: number): void {
    const item = this.cartItems.find((item) => item.product.id === productId);
    if (item) {
      item.quantity = quantity;
      if (item.quantity <= 0) {
        this.removeFromCart(productId);
      } else if (this.isBrowser) {
        this.saveCartToStorage();
      }
    }
    this.cartSubject.next(this.cartItems);
  }

  getTotalPrice(): number {
    return this.cartItems.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0,
    );
  }

  getTotalItems(): number {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  clearCart(): void {
    this.cartItems = [];
    if (this.isBrowser) {
      this.saveCartToStorage();
    }
    this.cartSubject.next(this.cartItems);
  }

  getCartObservable(): Observable<{ product: Product; quantity: number }[]> {
    return this.cartSubject.asObservable();
  }

  private saveCartToStorage(): void {
    if (this.isBrowser) {
      localStorage.setItem('cart', JSON.stringify(this.cartItems));
    }
  }

  private loadCartFromStorage(): void {
    if (this.isBrowser) {
      const cartData = localStorage.getItem('cart');
      if (cartData) {
        this.cartItems = JSON.parse(cartData);
      }
    }
  }
}
