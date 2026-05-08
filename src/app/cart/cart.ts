import { Component, input, output } from '@angular/core';
import { IProduct } from '../list-product/interfaces/product';
import { CartItem } from '../cart-item/cart-item';

@Component({
  selector: 'app-cart',
  imports: [CartItem],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  cart = input.required<(IProduct & {quantity: number})[]>();
  onRemove = output<number>();

  removeItem(productoId: number){
    this.onRemove.emit(productoId);
  }
}
