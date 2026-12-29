import { NgStyle } from '@angular/common';
import { Component, input, output } from '@angular/core';

// Exercise 2: a product has a name, price, category and stock.
export interface Product {
  name: string;
  price: number;
  category: 'tech' | 'book' | 'clothes';
  stock: number;
}

@Component({
  selector: 'app-product-card',
  imports: [NgStyle],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  product = input.required<Product>();
  addToCart = output<Product>();
}
