import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RestaurantService } from './services/restaurant';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('restaurant-app');

  constructor(
    private restaurantService: RestaurantService
  ) {}

  ngOnInit() {
    this.restaurantService.loadRestaurantData().subscribe(data => {
      this.restaurantService.setRestaurantData(data);
    });
  }

}
