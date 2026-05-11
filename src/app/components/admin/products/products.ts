import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent {
  products = [
    { name: 'Gym T-shirt', price: 25 },
    { name: 'Dumbbell', price: 50 }
  ];

  // إضافة منتج جديد
  addProduct() {
    const name = prompt('Enter product name:');
    const priceStr = prompt('Enter product price:');
    const price = Number(priceStr);
    if(name && !isNaN(price)){
      this.products.push({name, price});
    }
  }

  // حذف منتج
  deleteProduct(index:number){
    if(confirm('Delete this product?')) this.products.splice(index,1);
  }

  // تعديل منتج
  editProduct(index:number){
    const currentProduct = this.products[index];
    
    const name = prompt('Edit product name:', currentProduct.name);
    const priceStr = prompt('Edit price:', currentProduct.price.toString());
    const price = Number(priceStr);

    if(name && !isNaN(price)){
      this.products[index] = {name, price};
    }
  }
}