export interface Product {
id: string;
name: string;
price: number;
image: string;
category: string;
}

export const mockProducts: Product[] = [
  { id: '1', name: 'Minimalist Wireless Headphones', price: 129.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', category: 'Electronics' },
  { id: '2', name: 'Classic Leather Watch', price: 199.50, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', category: 'Accessories' }
];