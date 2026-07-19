"use client";

import Image from "next/image";
import { useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
  const value = query.trim();

  if (!value) return;

  onSearch(value);
};

  return (
    <div className="flex">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
        placeholder="Search for any IP address or domain"
        className="h-14 flex-1 rounded-l-2xl px-6 text-black outline-none"
      />

      <button
  onClick={handleSearch}
  className="flex h-14 w-14 items-center justify-center rounded-r-2xl bg-black transition hover:bg-neutral-700"
>
  <Image
    src="/images/icon-arrow.svg"
    alt="Search"
    width={12}
    height={12}
  />
</button>

    </div>
  );
}