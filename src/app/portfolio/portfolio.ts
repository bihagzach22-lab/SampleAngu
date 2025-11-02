import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
  constructor(private titleService: Title)  //change the tab name
  {
    this.titleService.setTitle('Zach Bihag - Portfolio');
  }
}
