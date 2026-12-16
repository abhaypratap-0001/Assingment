"use client";
import React from "react";
import Dropdown from "./dropdown";
import { name } from "next/dist/server/ci-info";

interface NavbarProps {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  total: number;
  limit: number;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  selectedCategory: string;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
}

const Navbar = ({
  page,
  setPage,
  total,
  limit,
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
}: NavbarProps) => {
  const totalPages = Math.ceil(total / limit);
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(0); // reset pagination when searching
  };

  return (
    <div className="navbar">
      <input
        type="search"
        placeholder="Search an item"
        name="search"
        value={search}
        onChange={handleSearchChange}
      />

      <div className="dropdown">
        <p>Sort by / Category:</p>

        <Dropdown
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          setPage={setPage}
        />
      </div>

      <div className="pagination">
        <button
          disabled={page === 0}
          onClick={() => {
            setPage((prev) => prev - 1);
            console.log(page);
          }}
        >
          Previous
        </button>

        <button
          disabled={page >= totalPages - 1 || totalPages === 0}
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Navbar;
