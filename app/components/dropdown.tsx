import { PRODUCT_CATEGORIES } from "../features/products/categories";

interface DropdownProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export default function Dropdown({ selectedCategory, setSelectedCategory }: DropdownProps) {
  return (
    <select
      id="product-category"
      value={selectedCategory}
      onChange={(event) => setSelectedCategory(event.currentTarget.value)}
    >
      <option value="">All products</option>
      {PRODUCT_CATEGORIES.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
    </select>
  );
}
