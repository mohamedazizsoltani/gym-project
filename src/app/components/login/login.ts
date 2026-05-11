import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user';
import { AdminService } from '../../services/admin';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  email = '';
  password = '';

  message = '';
  isSuccess = false;

  constructor(
    private userService: UserService,
    private adminService: AdminService,
    private router: Router
  ) {}

  login() {

    const data = {
      email: this.email,
      password: this.password
    };

    // 🔥 ADMIN FIRST
    this.adminService.login(data).subscribe({
      next: (admin: any) => {

        if (admin && admin.id) {
          localStorage.setItem("admin", JSON.stringify(admin));
          localStorage.removeItem("user");

          this.router.navigateByUrl('/admin');
          return;
        }

        this.loginUser(data);
      },
      error: () => {
        this.loginUser(data);
      }
    });
  }

  // 👤 USER LOGIN
  loginUser(data: any) {

    this.userService.login(data).subscribe({
      next: (user: any) => {

        if (user && user.id) {

          localStorage.setItem("user", JSON.stringify(user));
          localStorage.removeItem("admin");

          if (user.role === "coach" || user.role === "user") {
            this.router.navigateByUrl('/courses');
          } else {
            this.router.navigateByUrl('/courses');
          }

        } else {
          this.message = "Invalid credentials ❌";
        }
      },
      error: () => {
        this.message = "Server error ❌";
      }
    });
  }
}