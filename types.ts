
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  affiliateUrl: string;
  rating: number;
  featured?: boolean;
}

export type Category = 'Tecnologia' | 'Lifestyle' | 'Casa' | 'Moda' | 'Todos';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
