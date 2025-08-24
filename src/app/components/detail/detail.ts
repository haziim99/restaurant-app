import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Restaurant, Burger, Drink } from '../../models/restaurant';
import { RestaurantService } from '../../services/restaurant';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule

  ],
  templateUrl: './detail.html',
  styleUrl: './detail.css'
})
export class Detail {
 item: Burger | Drink | null = null;
  type: 'burger' | 'drink' = 'burger';
  restaurant: Restaurant | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private restaurantService: RestaurantService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.type = params['type'];
      const id = params['id'];

      this.restaurantService.getRestaurantData().subscribe(restaurant => {
        this.restaurant = restaurant;
        if (restaurant) {
          if (this.type === 'burger') {
            this.item = restaurant.burgers.find(b => b.id === id) || null;
          } else {
            this.item = restaurant.drinks.find(d => d.id === id) || null;
          }
        }
      });
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }

  isBurger(item: Burger | Drink): item is Burger {
    return this.type === 'burger';
  }
}
