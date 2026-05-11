import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../services/user';
import { AdminService } from '../../services/admin';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {

  name: string = '';
  email: string = '';
  role: string = '';
  password: string = '';
  confirm_password: string = '';

  message: string = '';
  isSuccess: boolean = false;

  constructor(
    private userService: UserService,
    private adminService: AdminService,
    private router: Router
  ) {}

  signup() {

    this.message = '';
    this.isSuccess = false;

    // ✅ Validation
    if (!this.name || !this.email || !this.role || !this.password || !this.confirm_password) {
      this.message = "All fields are required ❌";
      return;
    }

    if (this.password !== this.confirm_password) {
      this.message = "Passwords do not match ❌";
      return;
    }

    const data = {
      username: this.name,
      email: this.email,
      password: this.password,
      role: this.role
    };

    // ✅ ADMIN -> /api/admins/signup
    if (this.role === "ADMIN") {

      this.adminService.signup(data).subscribe({
        next: () => {
          this.message = "Admin created successfully ✅";
          this.isSuccess = true;

          setTimeout(() => {
            this.resetForm();
            this.router.navigate(['/login']);
          }, 1500);
        },
        error: (err) => {
          console.log("Admin signup error:", err);
          this.message = "Admin signup failed ❌";
          this.isSuccess = false;
        }
      });

    }

    // ✅ USER / COACH -> /api/users
    else if (this.role === "USER" || this.role === "COACH") {

      this.userService.addUser(data).subscribe({
        next: () => {

          this.message = (this.role === "USER")
            ? "User created successfully ✅"
            : "Coach created successfully ✅";

          this.isSuccess = true;

          setTimeout(() => {
            this.resetForm();
            this.router.navigate(['/login']);
          }, 1500);
        },
        error: (err) => {
          console.log("User/Coach signup error:", err);
          this.message = "Signup failed ❌";
          this.isSuccess = false;
        }
      });

    } 
    else {
      this.message = "Invalid role ❌";
      this.isSuccess = false;
    }
  }

  resetForm() {
    this.name = '';
    this.email = '';
    this.role = '';
    this.password = '';
    this.confirm_password = '';
  }
}