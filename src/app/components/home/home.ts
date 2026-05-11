import { Component } from '@angular/core';
import { About } from "../about/about";
import { Blog } from "../blog/blog";
import { Preloader } from "../preloader/preloader";
import { Scroll } from "../scroll/scroll";
import { Slider } from "../slider/slider";
import { Coach } from "../coach/coach";

@Component({
  selector: 'app-home',
  imports: [About, Blog, Coach, Preloader, Scroll, Slider, Coach],

  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
