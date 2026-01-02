
export type DrinkSize = 'small' | 'medium' | 'large';

export interface Beverage {
  id: string;
  name: string;
  price: number;
  image: string;
  color: string;
}

export interface OrderItem {
  drink: Beverage;
  size: DrinkSize;
  hasCream: boolean;
  totalPrice: number;
}

export interface FeedbackEntry {
  id: string;
  rating: number;
  comment: string;
  date: string;
}

export enum PaymentMethod {
  VISA = 'visa',
  CASH = 'cash'
}

export type ViewState = 'welcome' | 'menu' | 'customize' | 'checkout' | 'preparing' | 'feedback' | 'finished';
