import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [],
  templateUrl: './resume.html',
  styleUrl: './resume.css',
})
export class Resume {
  constructor(private titleService: Title)  //change the tab name
  {
    this.titleService.setTitle('Zach Bihag - Resume');
  }
}
