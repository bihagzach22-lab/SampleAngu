import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  constructor(private titleService: Title)  //change the tab name
  {
    this.titleService.setTitle('Zach Bihag - Contact');
  }
}
