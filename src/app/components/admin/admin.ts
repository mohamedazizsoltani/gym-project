import { Component, OnInit } from '@angular/core';
import { UsersComponent } from './users/users';
import { CoachesComponent } from './coaches/coaches';
import { ProductsComponent } from './products/products';
import { CommonModule } from '@angular/common';
import { PricingAdComponent } from "../pricing-ad/pricing-ad";
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [UsersComponent, CoachesComponent, ProductsComponent, CommonModule, PricingAdComponent],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class AdminComponent implements OnInit {

  tab: string = 'users';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const userData = localStorage.getItem("user");

    if (!userData) {
      this.router.navigate(['/login']);
      return;
    }

    const user = JSON.parse(userData);

    if (user.role !== "admin") {
      this.router.navigate(['/']);
      return;
    }
  }

  changeTab(name: string) {
    this.tab = name;
  }
}