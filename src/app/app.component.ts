import { Component } from '@angular/core';
import {FrontendFormComponent} from './components/frontend-form/frontend-form.component';

@Component({
  selector: 'app-root',
  imports: [FrontendFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: true
})
export class AppComponent {
  title = 'test-reactive-form';
}
