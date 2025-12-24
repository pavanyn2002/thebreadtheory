export type CategoryId = 
  | 'savory-toast' 
  | 'sweet-toast' 
  | 'jumbo' 
  | 'rolls-wraps' 
  | 'toasties' 
  | 'korean-buns' 
  | 'donuts' 
  | 'juices';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: CategoryId;
  image: string;
  isVegetarian?: boolean; 
}

export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  targetCategory: CategoryId;
  image: string;
}