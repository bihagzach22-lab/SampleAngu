import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser'; //change the tab name

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {


  constructor(private titleService: Title)  //change the tab name
  {
    this.titleService.setTitle('Zach Bihag - Home');
  }
}
