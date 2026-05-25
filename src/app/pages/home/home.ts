import { FormsModule } from '@angular/forms';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  productName = '';
  products = signal<string[]>([]);

  addProduct() {
    this.products.update((products) => [...products, this.productName]);
    this.productName = '';
  }
}
