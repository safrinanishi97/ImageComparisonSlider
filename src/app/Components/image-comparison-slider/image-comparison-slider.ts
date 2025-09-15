import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Host, HostListener, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface Comparison {
  before: string;
  after: string;
}

@Component({
  selector: 'app-image-comparison-slider',
  imports: [CommonModule,RouterOutlet],
  templateUrl: './image-comparison-slider.html',
  styleUrl: './image-comparison-slider.css'
})
export class ImageComparisonSlider {

beforeImage = 'https://picsum.photos/id/1018/1000/600'; 
afterImage = 'https://picsum.photos/id/1015/1000/600';  

@ViewChild('overlay', {static: true}) overlay!: ElementRef;
private isSliding = false;

startSlide(event: MouseEvent | TouchEvent) {
  event.preventDefault();
  this.isSliding = true;
}
@HostListener('window:mouseup')
@HostListener('window:touchend')

stopSlide() {
  this.isSliding = false;
}
@HostListener('window:mousemove', ['$event'])
@HostListener('window:touchmove', ['$event'])

mouseSlide(event: MouseEvent | TouchEvent) {
if (!this.isSliding) return;

const container = this.overlay.nativeElement.parentElement as HTMLElement;
const rect = container.getBoundingClientRect();

let x = (event instanceof MouseEvent ? event.clientX : event.touches[0].clientX) - rect.left;

if (x < 0) x = 0;
if (x > rect.width) x = rect.width;
this.overlay.nativeElement.style.width = x + 'px';

const slider = container.querySelector('.img-comp-slider') as HTMLElement;
 slider.style.left = x + 'px';
}
}
