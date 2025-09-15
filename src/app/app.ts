import { Component, signal } from '@angular/core';
import { PetSearch } from './components/pet-search/pet-search';

@Component({
  selector: 'app-root',
  imports: [PetSearch],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
