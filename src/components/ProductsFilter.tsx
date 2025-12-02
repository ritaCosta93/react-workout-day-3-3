import type { ProductsFilterProps } from '../types/Products';

export const ProductsFilter = ({ value, onChange }: ProductsFilterProps) => {
  return (
    <div className="flex flex-row gap-2">
      <label htmlFor="search"> Search</label>
      <input
        type="text"
        name="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search product"
        className="border border-blue-600 rounded-sm"
      />
    </div>
  );
};
