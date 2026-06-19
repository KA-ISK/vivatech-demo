export type ProductCategory = 'parfum' | 'maroquinerie';

export type StockStatus = 'disponible' | 'faible' | 'rupture';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  subcategory: string;
  quantity: number;
  price: number;
  variants: string[];
  description: string;
}

export interface ProductFilter {
  category: ProductCategory | 'all';
  search: string;
  sortBy: 'name' | 'price' | 'quantity';
  sortOrder: 'asc' | 'desc';
}

export function getStockStatus(quantity: number): StockStatus {
  if (quantity === 0) return 'rupture';
  if (quantity <= 5) return 'faible';
  return 'disponible';
}

export function getStockLabel(status: StockStatus): string {
  switch (status) {
    case 'disponible': return 'Disponible';
    case 'faible': return 'Stock faible';
    case 'rupture': return 'Rupture';
  }
}
