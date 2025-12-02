import type { Product } from '../types/Products';

export const ProductItem = (product: Product) => {
  return (
    <div key={product.id} className="flex flex-col border p-2 rounded shadow">
      <div className="font-semibold">{product.title}</div>
      <img
        src={product.image}
        className="w-full h-48 object-contain"
        alt={product.title}
      />
      <div className="text-sm">{product.description}</div>
      <div>{product.category}</div>
      <div>${product.price}</div>
      <div>⭐ {product.rating.rate}</div>
      <div>({product.rating.count})</div>
    </div>
  );
};

export default ProductItem;
