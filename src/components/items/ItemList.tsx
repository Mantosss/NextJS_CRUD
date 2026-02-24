"use client"

import { useItemStore } from "@/store/itemStore"
import ItemCard from "./ItemCard"

export default function ItemList() {
  const { items, searchTerm } = useItemStore()

  const filtered = items.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (filtered.length === 0) {
    return <p>No items found.</p>
  }

  return (
    <div>
      {filtered.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  )
}