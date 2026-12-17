"use client";

import { useEffect, useState } from "react";
import { getProducts } from "../features/products/api";
import type { Product } from "../features/products/types";
import Navbar from "./navbar";
import "./products.css";

const PAGE_SIZE = 10;

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(0);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError(null);
      void getProducts({ page, limit: PAGE_SIZE, category: selectedCategory, search: debouncedSearch }, controller.signal)
        .then((result) => {
          setProducts(result.products);
          setTotal(result.total);
        })
        .catch((reason: unknown) => {
          if (reason instanceof Error && reason.name === "AbortError") return;
          setProducts([]);
          setTotal(0);
          setError(reason instanceof Error ? reason.message : "Unable to load products. Please try again.");
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 0);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [page, selectedCategory, debouncedSearch]);

  return (
    <main className="products-page">
      <h1>Product List</h1>
      <Navbar
        page={page}
        setPage={setPage}
        total={total}
        limit={PAGE_SIZE}
        search={search}
        setSearch={setSearch}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {loading ? (
        <p role="status" aria-live="polite">Loading products...</p>
      ) : error ? (
        <p className="products-message" role="alert">{error}</p>
      ) : products.length === 0 ? (
        <p className="products-message">No products found. Try another search or category.</p>
      ) : (
        <div className="product-grid" aria-label="Products">
          {products.map((product) => (
            <article key={product.id} className="product-card">
              {product.thumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={product.thumbnail} alt={product.title} className="product-image" loading="lazy" />
              ) : (
                <div className="product-image product-image-placeholder" role="img" aria-label="Image unavailable">Image unavailable</div>
              )}
              <h2>{product.title}</h2>
              <p>Price: ${product.price.toFixed(2)}</p>
              <p>Rating: {product.rating === null ? "Not rated" : product.rating}</p>
              <p>Stock: {product.stock === null ? "Unavailable" : product.stock}</p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
