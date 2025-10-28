import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CityService } from '../services/city.service';


@Component({
  selector: 'app-saved-cities',
  imports: [CommonModule],
  templateUrl: './saved-cities.component.html',
  styleUrl: './saved-cities.component.css'
})
export class SavedCitiesComponent {
  savedCities: any[] = [];

  constructor(private cityService: CityService) {}
  ngOnInit() {
    this.savedCities = this.cityService.SavedCities;
  }

  removeCity(cityName: string) {
    this.cityService.removeCity(cityName);
  }
}
