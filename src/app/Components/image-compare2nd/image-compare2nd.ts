import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, HostListener, Input, QueryList, Renderer2, ViewChildren } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface Comparison {
  before: string;
  after: string;
}

@Component({
  selector: 'app-image-compare2nd',
  imports: [CommonModule, RouterOutlet],
  templateUrl: './image-compare2nd.html',
  styleUrl: './image-compare2nd.css'
})
export class ImageCompare2nd implements AfterViewInit {

 comparisons: Comparison[] = [
    { before: 'https://picsum.photos/id/1018/1000/600', after: 'https://picsum.photos/id/1015/1000/600' },
    { before: 'https://picsum.photos/id/1020/1000/600', after: 'https://picsum.photos/id/1021/1000/600' },
    { before: 'https://picsum.photos/id/1015/1000/600', after: 'https://picsum.photos/id/1031/1000/600' }
  ];
  @ViewChildren('overlay') overlays!: QueryList<ElementRef>;
  private isSliding = false;
  private currentOverlay!: HTMLElement;

  ngAfterViewInit() {
    // Optional: Initialize first overlay width if needed
    this.overlays.forEach((overlay) => {
      overlay.nativeElement.style.width = '50%';
    });
  }
startSlide(event: MouseEvent | TouchEvent, overlay: HTMLElement) {
  event.preventDefault();
  this.isSliding = true;
  this.currentOverlay = overlay;
}
  @HostListener('window:mouseup')
  @HostListener('window:touchend')
  stopSlide() {
    this.isSliding = false;
  }

  @HostListener('window:mousemove', ['$event'])
  @HostListener('window:touchmove', ['$event'])
  moveSlide(event: MouseEvent | TouchEvent) {
    if (!this.isSliding || !this.currentOverlay) return;

    const container = this.currentOverlay.parentElement as HTMLElement;
    const rect = container.getBoundingClientRect();

    let x = (event instanceof MouseEvent ? event.clientX : event.touches[0].clientX) - rect.left;

    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    this.currentOverlay.style.width = x + 'px';
    const slider = container.querySelector('.img-comp-slider') as HTMLElement;
    slider.style.left = x + 'px';
  }
}
