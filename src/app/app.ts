import { Component } from '@angular/core';
import { Tab, TabContent, TabGroup, TabHeaders } from './shared/components/tabs';

@Component({
  selector: 'app-root',
  imports: [TabGroup, TabHeaders, TabContent, Tab],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
