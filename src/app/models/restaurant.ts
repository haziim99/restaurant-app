export interface Restaurant {
  name: string;
  address: string;
  burgers: Burger[];
  drinks: Drink[];
}

export interface Burger {
  id: string;
  name: string;
  description: string;
  price: number;
  weight: number;
  vegetarian: boolean;
  specialIngredients: string[];
  allergens: string[];
  image: string;
  availability?: {
    from: string;
    to: string;
  };
}

export interface Drink {
  id: string;
  name: string;
  price?: number;
  image: string;description: string;
  alcoholic?: boolean;
}
