"use client";

import { useState } from "react";
import "./products.css";

const category = [
  { slug: "beauty", name: "Beauty" },
  { slug: "fragrances", name: "Fragrances" },
  { slug: "furniture", name: "Furniture" },
  { slug: "groceries", name: "Groceries" },
  { slug: "home-decoration", name: "Home Decoration" },
  { slug: "kitchen-accessories", name: "Kitchen Accessories" },
  { slug: "laptops", name: "Laptops" },
  { slug: "mens-shirts", name: "Mens Shirts" },
  { slug: "mens-shoes", name: "Mens Shoes" },
  { slug: "mens-watches", name: "Mens Watches" },
  { slug: "mobile-accessories", name: "Mobile Accessories" },
  { slug: "motorcycle", name: "Motorcycle" },
  { slug: "skin-care", name: "Skin Care" },
  { slug: "smartphones", name: "Smartphones" },
  { slug: "sports-accessories", name: "Sports Accessories" },
  { slug: "sunglasses", name: "Sunglasses" },
  { slug: "tablets", name: "Tablets" },
  { slug: "tops", name: "Tops" },
  { slug: "vehicle", name: "Vehicle" },
  { slug: "womens-bags", name: "Womens Bags" },
  { slug: "womens-dresses", name: "Womens Dresses" },
  { slug: "womens-jewellery", name: "Womens Jewellery" },
  { slug: "womens-shoes", name: "Womens Shoes" },
  { slug: "womens-watches", name: "Womens Watches" },
];

interface DropdownProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  setPage: (page: number) => void;
}

function Dropdown({
  selectedCategory,
  setSelectedCategory,
  setPage,
}: DropdownProps) {
  const [open, setOpen] = useState(false);

  const handleCategory = (slug: string) => {
    setSelectedCategory(slug);
    setPage(0);
    setOpen(false);
  };

  return (
    <div>
      <button onClick={() => setOpen(!open)}>
        {selectedCategory || "Select Category"}
      </button>

      {open && (
        <div
          style={{
            border: "1px solid black",
            padding: "10px",
            backgroundColor: "#fff",
            position: "relative",
            overflow: "visible",
          }}
        >
          <p onClick={() => handleCategory("")}>All Products</p>

          {category.map((item) => (
            <p
              key={item.slug}
              onClick={() => handleCategory(item.slug)}
              style={{ cursor: "pointer" }}
            >
              {item.name}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dropdown;
