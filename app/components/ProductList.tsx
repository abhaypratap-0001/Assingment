"use client";

import React, { useEffect, useState } from "react";
import GetData from "../services/api/GetData";
import Navbar from "./navbar";
import "./products.css";

const ProductList = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const limit = 10;
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(0);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [search]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await GetData(
          page,
          limit,
          selectedCategory,
          debouncedSearch,
        );
        setProducts(data.products);
        setTotal(data.total);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page, selectedCategory, debouncedSearch]);

  return (
    <div>
      <h1>Product List</h1>

      <Navbar
        page={page}
        setPage={setPage}
        total={total}
        limit={limit}
        search={search}
        setSearch={setSearch}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="product-grid">
          {products.map((item) => (
            <div key={item.id} className="product-card">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="product-image"
              />

              <h3>{item.title}</h3>
              <p>Price: ${item.price}</p>
              <p>Rating: {item.rating}</p>
              <p>Stock: {item.stock}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
