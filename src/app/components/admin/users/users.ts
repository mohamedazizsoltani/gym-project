import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class UsersComponent {
  users = [
    { name: 'Ali', email: 'ali@gmail.com' },
    { name: 'Sami', email: 'sami@gmail.com' },
    { name: 'Mouna', email: 'mouna@gmail.com' }
  ];

  addUser() {
    const name = prompt('Enter user name:');
    const email = prompt('Enter user email:');
    if (name && email) this.users.push({ name, email });
  }

  deleteUser(index: number) {
    if(confirm('Delete this user?')) this.users.splice(index,1);
  }

  editUser(index: number) {
    const name = prompt('Edit user name:', this.users[index].name);
    const email = prompt('Edit user email:', this.users[index].email);
    if(name && email){
      this.users[index] = { name, email };
    }
  }
}