import { Routes } from '@angular/router';
import { ImageComparisonSlider } from './Components/image-comparison-slider/image-comparison-slider';
import { ImageCompare2nd } from './Components/image-compare2nd/image-compare2nd';
import { ImageComparisonSlider3 } from './Components/image-comparison-slider3/image-comparison-slider3';

export const routes: Routes = [
   { path: 'image-comparison-slider', component: ImageComparisonSlider },
   { path: 'image-compare-2nd', component: ImageCompare2nd },
   { path: 'image-comparison-slider3', component: ImageComparisonSlider3 }
];
