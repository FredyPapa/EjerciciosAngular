import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListProduct } from './list-product/list-product';
import { Cart } from './cart/cart';
import { IProduct } from './list-product/interfaces/product';

@Component({
  selector: 'app-root',
  imports: [ListProduct, Cart],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  cart = signal<(IProduct & {quantity: number})[]>([]);
  
  addToCart(product: IProduct){
    const existingProduct = this.cart().find(item => item.id === product.id);
    if(existingProduct){
      this.cart.update(prev => prev.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item));
    }else{
      this.cart.update(prev => [...prev, {...product, quantity: 1}]);
    }
  }

  removeItemCart(productId: number){
    this.cart.update(prev => prev.filter(item => item.id !== productId));
  }
}

