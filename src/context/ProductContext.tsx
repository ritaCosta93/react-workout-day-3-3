import { createContext, useContext, useState } from 'react';
import api from '../services/api';
import type { Product, ProductsContextType } from '../types/Products';

const ProductContext = createContext<ProductsContextType | null>(null);

export const ProductProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const getProducts = () => {
    setLoading(true);
    api
      .getProducts()
      .then(({ data }) => {
        setProducts(data);
      })
      .catch((error) => {
        setError(error);
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
        setError('');
      });
  };

  return (
    <ProductContext.Provider value={{ products, loading, error, getProducts }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProducts must be used inside ProductProvider');
  return ctx;
};
