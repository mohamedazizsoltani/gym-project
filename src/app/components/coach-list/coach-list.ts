import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-coach-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './coach-list.html',
  styleUrls: ['./coach-list.css']
})
export class CoachListComponent implements OnInit {

  type: string | null = null;

  allCoaches = [

    { name: 'Ahmed Ben Ali', type: 'musculation', hours: '08:00 - 14:00', certificates: 'IFBB Certified / Level 2 Bodybuilding', image: 'assets/img/coaches/coach1.jpg' },
    { name: 'Karim Trabelsi', type: 'musculation', hours: '14:00 - 20:00', certificates: 'ISSA Personal Trainer', image: 'assets/img/coaches/coach2.jpg' },
    { name: 'Sami Gharbi', type: 'musculation', hours: '09:00 - 15:00', certificates: 'Strength & Conditioning Specialist', image: 'assets/img/coaches/coach3.jpg' },

    { name: 'Omar Mansour', type: 'CrossFit', hours: '10:00 - 16:00', certificates: 'CrossFit Level 2', image: 'assets/img/coaches/coach4.jpg' },
    { name: 'Sara Khalil', type: 'CrossFit', hours: '12:00 - 18:00', certificates: 'CrossFit Nutrition Specialist', image: 'assets/img/coaches/crossfit.jpg' },
    { name: 'Leila Fares', type: 'CrossFit', hours: '14:00 - 20:00', certificates: 'CrossFit Mobility Coach', image: 'assets/img/coaches/coach6.jpg' },

    { name: 'Nour Ben Salem', type: 'Coach Nutrition', hours: '08:00 - 13:00', certificates: 'Clinical Nutritionist', image: 'assets/img/coaches/coach7.jpg' },
    { name: 'Yasmine Kallel', type: 'Coach Nutrition', hours: '11:00 - 17:00', certificates: 'Sports Nutrition Expert', image: 'assets/img/coaches/coach8.jpg' },
    { name: 'Hedi Chaabane', type: 'Coach Nutrition', hours: '15:00 - 21:00', certificates: 'Weight Management Specialist', image: 'assets/img/coaches/nutrition.jpg' },

    { name: 'Walid Triki', type: 'Coach Cardio', hours: '07:00 - 12:00', certificates: 'HIIT & Cardio Specialist', image: 'assets/img/coaches/coach10.jpg' },
    { name: 'Rania Bouazizi', type: 'Coach Cardio', hours: '10:00 - 15:00', certificates: 'Aerobic Fitness Trainer', image: 'assets/img/coaches/coach11.jpg' },
    { name: 'Fares Jaziri', type: 'Coach Cardio', hours: '16:00 - 22:00', certificates: 'Endurance Performance Coach', image: 'assets/img/coaches/cardio.jpg' },

    { name: 'Maha Ben Amor', type: 'Coach Yoga', hours: '08:00 - 12:00', certificates: 'Certified Yoga Instructor (RYT-200)', image: 'assets/img/coaches/coach13.jpg' },
    { name: 'Salma Ghodhbani', type: 'Coach Yoga', hours: '13:00 - 18:00', certificates: 'Hatha & Vinyasa Specialist', image: 'assets/img/coaches/coach14.jpg' },
    { name: 'Imen Karray', type: 'Coach Yoga', hours: '17:00 - 21:00', certificates: 'Yoga Therapy Certified', image: 'assets/img/coaches/yoga.jpg' },

    { name: 'Tarek Mejri', type: 'Coach Mental', hours: '09:00 - 14:00', certificates: 'Certified Life Coach', image: 'assets/img/coaches/coach16.jpg' },
    { name: 'Amira Chaari', type: 'Coach Mental', hours: '12:00 - 18:00', certificates: 'Mindset & Motivation Specialist', image: 'assets/img/coaches/coach17.jpg' },
    { name: 'Skander Miled', type: 'Coach Mental', hours: '15:00 - 22:00', certificates: 'Performance Psychology Coach', image: 'assets/img/coaches/motivatin.jpg' }
  ];

  filteredCoaches: any[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.type = params['type'];
      this.filteredCoaches = this.type
        ? this.allCoaches.filter(c => c.type === this.type)
        : this.allCoaches;
    });
  }
}