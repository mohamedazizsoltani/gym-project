import { Routes } from '@angular/router';

import { LoginComponent } from './components/login/login';
import { Home } from './components/home/home';
import { SignupComponent } from './components/signup/signup';
import { Pricing } from './components/pricing/pricing';
import { Courses } from './components/courses/courses';
import { Coach } from './components/coach/coach';
import { ChatComponent } from './components/chat/chat';
import { CoachListComponent } from './components/coach-list/coach-list';
import { About } from './components/about/about';
import { Teams } from './components/teams/teams';
import { TeamsF } from './components/teams-f/teams-f';
import { Contact } from './components/contact/contact';

import { AdminComponent } from './components/admin/admin';
import { ProductsComponent } from './components/admin/products/products';
import { CoachesComponent } from './components/admin/coaches/coaches';

export const routes: Routes = [

  { path: "", component: Home },
  { path: "login", component: LoginComponent },
  { path: "signup", component: SignupComponent },

  { path: "pricing", component: Pricing },
  { path: "courses", component: Courses },
  { path: "coach", component: Coach },
  { path: "chat", component: ChatComponent },

  { path: "coach-list", component: CoachListComponent },
  { path: "about", component: About },
  { path: "teams", component: Teams },
  { path: "teams-f", component: TeamsF },
  { path: "contact", component: Contact },

  // 🔥 ADMIN SECTION (correct way)
  { path: "admin", component: AdminComponent },
  { path: "admin/products", component: ProductsComponent },
  { path: "admin/coaches", component: CoachesComponent },

];


