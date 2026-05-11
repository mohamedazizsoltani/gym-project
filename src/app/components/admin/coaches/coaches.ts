import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-coaches',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './coaches.html',
  styleUrls: ['./coaches.css']
})
export class CoachesComponent {
  coaches = [
    { name: 'Karim', speciality: 'Fitness' },
    { name: 'Sara', speciality: 'Yoga' }
  ];

  addCoach() {
    const name = prompt('Enter coach name:');
    const speciality = prompt('Enter speciality:');
    if (name && speciality) this.coaches.push({ name, speciality });
  }

  deleteCoach(index: number) {
    if(confirm('Delete this coach?')) this.coaches.splice(index,1);
  }

  editCoach(index: number){
    const name = prompt('Edit coach name:', this.coaches[index].name);
    const speciality = prompt('Edit speciality:', this.coaches[index].speciality);
    if(name && speciality){
      this.coaches[index] = { name, speciality };
    }
  }
}