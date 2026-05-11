import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- لازم هنا باش ngModel يشتغل

@Component({
  selector: 'app-pricing-ad',
  standalone: true,
  imports: [CommonModule, FormsModule], // <-- FormsModule هنا
  templateUrl: './pricing-ad.html',
  styleUrls: ['./pricing-ad.css']
})
export class PricingAdComponent {

  planName: string = '';
  planPrice: number | null = null;

  pricingList: { name: string, price: number }[] = [];

  addPricing() {
    if(this.planName.trim() && this.planPrice !== null){
      this.pricingList.push({ name: this.planName, price: this.planPrice });
      this.planName = '';
      this.planPrice = null;
    }
  }

  editPricing(index:number){
    const plan = this.pricingList[index];
    const newName = prompt('Edit Plan Name', plan.name);
    const newPrice = prompt('Edit Price', plan.price.toString());
    if(newName !== null && newPrice !== null){
      plan.name = newName;
      plan.price = parseFloat(newPrice);
    }
  }

  deletePricing(index:number){
    if(confirm('Are you sure you want to delete this plan?')){
      this.pricingList.splice(index,1);
    }
  }

}