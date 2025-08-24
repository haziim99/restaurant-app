import { Component, OnInit } from '@angular/core';
import { RestaurantService } from '../../services/restaurant';
import { Restaurant, Burger, Drink } from '../../models/restaurant';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
  ],
  templateUrl: './overview.html',
  styleUrl: './overview.css'
})
export class Overview {
  restaurant: Restaurant | null = null;

  constructor(
    private restaurantService: RestaurantService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.restaurantService.getRestaurantData()
    .subscribe(
      data => {
      this.restaurant = data;
    });
  }

  isBurgerAvailable(burger: Burger): boolean {
    return this.restaurantService.isBurgerAvailable(burger);
  }

  openDetail(type: 'burger' | 'drink', id: string) {
    this.router.navigate(['/detail', type, id]);
  }
}
