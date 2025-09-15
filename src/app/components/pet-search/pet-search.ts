import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PetService } from '../../services/pet';
import { Pet } from '../../models/pet.interface';

@Component({
  selector: 'app-pet-search',
  imports: [FormsModule, CommonModule],
  templateUrl: './pet-search.html',
  styleUrl: './pet-search.css'
})
export class PetSearch {
  searchTerm = signal('');
  pets = signal<Pet[]>([]);
  isLoading = signal(false);
  isNoResults = signal(false);

  constructor(private petService: PetService) { }

  clear(): void {
    this.pets.set([]);
  }

  onSearch(): void {
    const term = this.searchTerm();
    this.isLoading.set(true);

    // to see the loading
    setTimeout(() => {
      if (term.trim()) {
        this.petService.searchPetsByName(term).subscribe({
          next: (results) => {
            this.pets.set(results);
            this.isNoResults.set(results.length == 0);
            this.isLoading.set(false);
          },
          error: (error) => {
            console.error('Error searching pets:', error);
            this.isNoResults.set(true);
            this.isLoading.set(false);
          }
        });
      } else {
        this.isLoading.set(true);
        this.petService.getAllPets().subscribe({
          next: (results) => {
            this.pets.set(results);
            this.isLoading.set(false);
          },
          error: (error) => {
            console.error('Error getting all pets:', error);
            this.isLoading.set(false);
          }
        });
      }
    }, 500);
  }

  onSearchTermChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchTerm.set(target.value);
  }
}
