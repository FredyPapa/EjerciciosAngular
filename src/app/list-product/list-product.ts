import { Component, output } from '@angular/core';
import { IProduct } from './interfaces/product';
import { Product } from '../product/product';

@Component({
  selector: 'app-list-product',
  imports: [Product],
  templateUrl: './list-product.html',
  styleUrl: './list-product.scss',
})
export class ListProduct {
  onAddToCart = output<IProduct>();

  public listProducts: IProduct[] = [
    { id: 1, name: 'Apple MacBook Pro 14" M3 Pro', price: 1999.00 },
    { id: 2, name: 'Sony 65" Class BRAVIA OLED 4K TV', price: 1699.99 },
    { id: 3, name: 'PlayStation 5 Console - Disc Edition', price: 499.99 },
    { id: 4, name: 'Xbox Series X Console', price: 499.99 },
    { id: 5, name: 'Nintendo Switch OLED Model', price: 349.99 },
    { id: 6, name: 'Apple iPhone 15 Pro Max 256GB', price: 1199.99 },
    { id: 7, name: 'Samsung Galaxy S24 Ultra 512GB', price: 1299.99 },
    { id: 8, name: 'Sony WH-1000XM5 Wireless Headphones', price: 398.99 },
    { id: 9, name: 'Apple AirPods Pro (2nd Gen)', price: 249.99 },
    { id: 10, name: 'Bose QuietComfort Ultra Wireless Headphones', price: 429.00 },
    { id: 11, name: 'LG 77" Class C3 Series OLED 4K TV', price: 2499.99 },
    { id: 12, name: 'Samsung 65" Class The Frame QLED 4K TV', price: 1999.99 },
    { id: 13, name: 'Dell XPS 15.6" FHD+ Laptop', price: 1499.00 },
    { id: 14, name: 'HP Envy 16" WQXGA Touch-Screen Laptop', price: 1349.99 },
    { id: 15, name: 'Lenovo Yoga 7i 2-in-1 16"', price: 1199.99 },
    { id: 16, name: 'Apple iPad (10th Gen) 64GB', price: 449.00 },
    { id: 17, name: 'Samsung Galaxy Tab S9 Ultra', price: 1199.99 },
    { id: 18, name: 'Amazon Echo Dot (5th Gen)', price: 49.99 },
    { id: 19, name: 'Google Nest Hub (2nd Gen)', price: 99.99 },
    { id: 20, name: 'Apple Watch Series 9 (GPS 45mm)', price: 399.00 },
    { id: 21, name: 'Garmin Fenix 7 Pro Sapphire Solar', price: 899.99 },
    { id: 22, name: 'Samsung Galaxy Watch 6 Classic', price: 399.99 },
    { id: 23, name: 'Canon EOS R6 Mark II Mirrorless Camera', price: 2499.00 },
    { id: 24, name: 'Sony Alpha 7 IV Mirrorless Camera', price: 2498.00 },
    { id: 25, name: 'Nikon Z8 Mirrorless Camera', price: 3999.99 },
    { id: 26, name: 'GoPro HERO12 Black Action Camera', price: 399.99 },
    { id: 27, name: 'DJI Osmo Action 4 Camera', price: 299.00 },
    { id: 28, name: 'Microsoft Surface Pro 9 13" Touch-Screen', price: 1539.99 },
    { id: 29, name: 'Asus ROG Zephyrus G14 Gaming Laptop', price: 1599.99 },
    { id: 30, name: 'Alienware m16 R2 Gaming Laptop', price: 1899.99 },
    { id: 31, name: 'MSI ROG Strix G16 Gaming Laptop', price: 1399.99 },
    { id: 32, name: 'Razer Blade 15 Gaming Laptop', price: 2499.99 },
    { id: 33, name: 'CyberPowerPC Gamer Supreme Desktop', price: 1799.99 },
    { id: 34, name: 'Corsair Vengeance i7400 Gaming Desktop', price: 2199.99 },
    { id: 35, name: 'iBUYPOWER TraceMR Gaming Desktop', price: 1149.99 },
    { id: 36, name: 'LG 27" UltraGear OLED Gaming Monitor', price: 999.99 },
    { id: 37, name: 'Samsung 49" Odyssey OLED G9 Monitor', price: 1799.99 },
    { id: 38, name: 'Dell Alienware 34" Curved QD-OLED Monitor', price: 1099.99 },
    { id: 39, name: 'ASUS ROG Swift 27" 1440p Monitor', price: 699.99 },
    { id: 40, name: 'Logitech G502 LIGHTSPEED Wireless Mouse', price: 149.99 },
    { id: 41, name: 'Razer DeathAdder V3 Pro Wireless Mouse', price: 149.99 },
    { id: 42, name: 'Corsair K70 RGB PRO Mechanical Keyboard', price: 169.99 },
    { id: 43, name: 'SteelSeries Apex Pro TKL Keyboard', price: 189.99 },
    { id: 44, name: 'Logitech Blue Yeti USB Microphone', price: 129.99 },
    { id: 45, name: 'Elgato Stream Deck MK.2', price: 149.99 },
    { id: 46, name: 'Dyson V15 Detect Cordless Vacuum', price: 749.99 },
    { id: 47, name: 'Shark Stratos Cordless Vacuum', price: 499.99 },
    { id: 48, name: 'Ninja Woodfire Outdoor Grill', price: 369.99 },
    { id: 49, name: 'Keurig K-Cafe Single Serve Coffee Maker', price: 189.99 },
    { id: 50, name: 'Apple iPad Pro 12.9" M2 (6th Gen)', price: 1099.00 }
  ];

  public addToCart(product: IProduct){
    console.log("Product added to cart: ",product);
    this.onAddToCart.emit(product);
  }
}
