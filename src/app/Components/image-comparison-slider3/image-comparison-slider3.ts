import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-image-comparison-slider3',
  imports: [CommonModule, FormsModule],
  templateUrl: './image-comparison-slider3.html',
  styleUrl: './image-comparison-slider3.css'
})
export class ImageComparisonSlider3 {
  sliderPosition = 50; 
  isDragging = false;

  beforeImage = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?...';
  
  afterImage = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?...';
  beforeLabel = 'Original';
  afterLabel = 'Enhanced';

  ngOnInit(): void {
    document.addEventListener('mousemove', this.onDrag.bind(this));
    document.addEventListener('touchmove', this.onDrag.bind(this));
    document.addEventListener('mouseup', this.stopDrag.bind(this));
    document.addEventListener('touchend', this.stopDrag.bind(this));
    document.addEventListener('keydown', this.handleKeyboard.bind(this));
  }

  startDrag(event: Event): void {
    event.preventDefault();
    this.isDragging = true;
  }

  onDrag(event: any): void {
    if (!this.isDragging) return;

    const container = document.querySelector('.comparison-container') as HTMLElement;
    if (!container) return;

    const rectangle = container.getBoundingClientRect();


    const horizontalCoordinate = event.type === 'touchmove' ? event.touches[0].clientX : event.clientX;

    let position = ((horizontalCoordinate - rectangle.left) / rectangle.width) * 100;

    position = Math.max(0, Math.min(100, position));

    this.sliderPosition = Math.round(position);
  }

  stopDrag(): void {
    this.isDragging = false;
  }

  resetSlider(): void {
    this.sliderPosition = 50;
  }

  adjustSlider(amount: number): void {
    this.sliderPosition = Math.max(0, Math.min(100, this.sliderPosition + amount));
  }

  handleKeyboard(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') {
      this.sliderPosition = Math.max(0, this.sliderPosition - 1);
    } else if (event.key === 'ArrowRight') {
      this.sliderPosition = Math.min(100, this.sliderPosition + 1);
    }
  }
}
