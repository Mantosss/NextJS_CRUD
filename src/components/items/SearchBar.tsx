"use client"

import { useItemStore } from "@/store/itemStore"

export default function SearchBar() {
  const setSearch = useItemStore((s) => s.setSearchTerm)

  return (
    <input
      placeholder="Search..."
      onChange={(e) => setSearch(e.target.value)}
    />
  )
}