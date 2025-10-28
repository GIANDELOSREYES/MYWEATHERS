import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../services/weather.service';
import { CommonModule } from '@angular/common';
import { CityService } from '../services/city.service';

@Component({
  selector: 'app-home',
  imports: [FormsModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  city: string = '';
  errorMessage: string = '';
  weatherData: any = null;

  constructor(
    private weatherService: WeatherService,
    private cityService: CityService
  ) {}

  getWeather() {
    this.errorMessage = '';

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weatherData = data;
      },
      error: () => {
        this.errorMessage = 'City Not found or API Error';
        this.weatherData = null;
      },
    });
  }

  saveCity() {
    if (this.weatherData) {
      this.cityService.saveCity(this.weatherData);
    }
  }

  get errorMessage1() {
    return this.errorMessage;
  }
}
