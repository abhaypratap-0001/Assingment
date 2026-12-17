"use client";

import type { ChangeEvent, Dispatch, SetStateAction } from "react";
import Dropdown from "./dropdown";

interface NavbarProps {
  page: number;
  setPage: Dispatch<SetStateAction<number>>;
  total: number;
  limit: number;
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  selectedCategory: string;
  setSelectedCategory: Dispatch<SetStateAction<string>>;
}

export default function Navbar({
  page, setPage, total, limit, search, setSearch, selectedCategory, setSelectedCategory,
}: NavbarProps) {
  const totalPages = Math.ceil(total / limit);
  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => setSearch(event.currentTarget.value);

  return (
    <nav className="navbar" aria-label="Product filters">
      <label>
        <span className="visually-hidden">Search products</span>
        <input type="search" placeholder="Search products" name="search" value={search} onChange={handleSearchChange} />
      </label>
      <div className="dropdown">
        <label htmlFor="product-category">Category:</label>
        <Dropdown
          selectedCategory={selectedCategory}
          setSelectedCategory={(category) => { setSelectedCategory(category); setPage(0); }}
        />
      </div>
      <div className="pagination" aria-label="Product pages">
        <button type="button" disabled={page <= 0} onClick={() => setPage((current) => Math.max(0, current - 1))}>
          Previous
        </button>
        <span aria-live="polite">{totalPages === 0 ? "0 / 0" : `${page + 1} / ${totalPages}`}</span>
        <button type="button" disabled={totalPages === 0 || page >= totalPages - 1} onClick={() => setPage((current) => Math.min(totalPages - 1, current + 1))}>
          Next
        </button>
      </div>
    </nav>
  );
}
