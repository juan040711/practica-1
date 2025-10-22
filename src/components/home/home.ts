import { Component } from '@angular/core';
import { CompoPadreComponent } from '../compo-padre/compo-padre.component';

@Component({
  selector: 'app-home',
  imports: [CompoPadreComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
}
