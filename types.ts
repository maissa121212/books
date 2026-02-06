
export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  cover: string;
  category: string;
  description: string;
  rating: number;
  pages: number;
  publishedDate: string;
}

export interface CartItem extends Book {
  quantity: number;
}

export type Category = 'All' | 'Fiction' | 'Non-Fiction' | 'Philosophy' | 'Classic' | 'Mystery';
