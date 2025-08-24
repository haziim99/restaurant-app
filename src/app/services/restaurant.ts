import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Restaurant, Burger, Drink } from '../models/restaurant';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {
  private restaurantData$ = new BehaviorSubject<Restaurant | null>(null);

  constructor(
    private http: HttpClient
  ) {}

  loadRestaurantData(): Observable<Restaurant> {
    return this.http.get<Restaurant>('assets/restaurant.json');
  }

  setRestaurantData(data: Restaurant) {
    this.restaurantData$.next(data);
  }

  getRestaurantData(): Observable<Restaurant | null> {
    return this.restaurantData$.asObservable();
  }

  isBurgerAvailable(burger: Burger): boolean {
    if (!burger.availability) return true;

    const now = new Date();
    const from = new Date(burger.availability.from);
    const to = new Date(burger.availability.to);

    return now >= from && now <= to;
  }
}
