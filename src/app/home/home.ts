import { Component } from '@angular/core';
import { Accordian } from '../accordian/accordian';
import { Carousel } from '../carousel/carousel';

@Component({
  imports: [Accordian, Carousel],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
