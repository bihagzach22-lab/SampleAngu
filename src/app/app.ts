import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header'; //add this when adding component
import { Nav } from './nav/nav';
import { Home } from './home/home';
import { Resume } from './resume/resume';
import { Contact } from './contact/contact';
import { Portfolio } from './portfolio/portfolio';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header,Nav,Home,Resume,Contact,Portfolio],  //add this when adding component
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngularPortfolioWebsite');
}
