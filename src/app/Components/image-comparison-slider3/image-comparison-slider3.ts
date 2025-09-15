import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-image-comparison-slider3',
  imports: [CommonModule, FormsModule],
  templateUrl: './image-comparison-slider3.html',
  styleUrl: './image-comparison-slider3.css'
})
export class ImageComparisonSlider3 {
sliderPosition = 50;
  isVerticalMode = false;
  isDragging = false;

  beforeImage = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?...';
    // beforeImage = 'https://picsum.photos/id/1018/1000/600';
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

    const rect = container.getBoundingClientRect();
    let position: number;

    if (this.isVerticalMode) {
      const y = event.type === 'touchmove' ? event.touches[0].clientY : event.clientY;
      position = 100 - Math.max(0, Math.min(100, ((y - rect.top) / rect.height) * 100));
    } else {
      const x = event.type === 'touchmove' ? event.touches[0].clientX : event.clientX;
      position = Math.max(0, Math.min(100, ((x - rect.left) / rect.width) * 100));
    }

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
    if (event.key === 'ArrowLeft' && !this.isVerticalMode) {
      this.sliderPosition = Math.max(0, this.sliderPosition - 1);
    } else if (event.key === 'ArrowRight' && !this.isVerticalMode) {
      this.sliderPosition = Math.min(100, this.sliderPosition + 1);
    } else if (event.key === 'ArrowUp' && this.isVerticalMode) {
      this.sliderPosition = Math.min(100, this.sliderPosition + 1);
    } else if (event.key === 'ArrowDown' && this.isVerticalMode) {
      this.sliderPosition = Math.max(0, this.sliderPosition - 1);
    }
  }

  setMode(isVertical: boolean): void {
    this.isVerticalMode = isVertical;
    this.sliderPosition = 50;
  }
}
