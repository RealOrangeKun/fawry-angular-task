import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Pet } from '../models/pet.interface';

@Injectable({
  providedIn: 'root'
})
export class PetService {
  private dataUrl = '/pets.json';

  constructor(private http: HttpClient) {}

  getAllPets(): Observable<Pet[]> {
    return this.http.get<{ pets: Pet[] }>(this.dataUrl).pipe(
      map(response => response.pets)
    );
  }

  searchPetsByName(name: string): Observable<Pet[]> {
    return this.getAllPets().pipe(
      map(pets => pets.filter(pet =>
        pet.name.toLowerCase().includes(name.toLowerCase())
      ))
    );
  }
}
