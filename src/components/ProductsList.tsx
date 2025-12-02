import { useEffect, useMemo, useState } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductItem from './ProductItem';
import { ProductsFilter } from './ProductsFilter';

const ProductsList = () => {
  const { products, getProducts } = useProducts();
  const [search, setSearch] = useState('');

  useEffect(() => {
    getProducts();
  }, [getProducts]);

  const filteredProducts = useMemo(() => {
    return products?.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [products, search]);

  const productItems = useMemo(() => {
    return filteredProducts?.map((product) => (
      <ProductItem
        key={product.id}
        id={product.id}
        title={product.title}
        price={product.price}
        description={product.description}
        category={product.category}
        image={product.image}
        rating={{
          rate: product.rating.rate,
          count: product.rating.count,
        }}
      />
    ));
  }, [filteredProducts]);

  return (
    <div className="flex flex-col">
      <div className="flex flex-row">
        <h1 className="text-2xl">Products</h1>
      </div>
      <ProductsFilter value={search} onChange={setSearch} />
      <div className="grid grid-cols-4 gap-4 mt-4">{productItems}</div>
    </div>
  );
};

export default ProductsList;
