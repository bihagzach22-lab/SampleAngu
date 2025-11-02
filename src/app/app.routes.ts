import { Routes } from '@angular/router';

import { Home } from './home/home';
import { Resume } from './resume/resume';
import { Contact } from './contact/contact';
import { Portfolio } from './portfolio/portfolio';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' }, // default route
  { path: 'home', component: Home },
  { path: 'resume', component: Resume },
  { path: 'portfolio', component: Portfolio },
  { path: 'contact', component: Contact }
];
