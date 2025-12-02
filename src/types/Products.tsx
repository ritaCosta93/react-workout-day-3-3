export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
};

export type ProductRating = {
  rate: number;
  count: number;
};

export type ProductsContextType = {
  products: Product[] | null;
  loading: boolean;
  error: string;
  getProducts: () => void;
};

//Products filter
export type ProductsFilterProps = {
  value: string;
  onChange: (value: string) => void;
};
export type FilterState = {
  search: string;
};

export type FilterAction =
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'RESET' };
