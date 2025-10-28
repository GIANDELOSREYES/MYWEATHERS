import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CityService {
  savedCities: any[] = [];

  get SavedCities() {
    return this.savedCities;
  }

  saveCity(cityData: any) {
    this.savedCities.push({
      city: cityData.location.name,
      temperature: cityData.current.temperature,
    });
  }

  removeCity(cityName: string) {
    const index = this.savedCities.findIndex(city => city.city === cityName);
    if (index !== -1) {
      this.savedCities.splice(index, 1);
    }
  }
}
