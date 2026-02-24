"use client"

import { useState } from "react"
import { Item } from "@/types/item"
import { useItemStore } from "@/store/itemStore"
import { formatDate } from "@/lib/utils"

interface ItemCardProps {
  item: Item
}

export default function ItemCard({ item }: ItemCardProps) {
  const { updateItem, deleteItem, loading } = useItemStore()

  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(item.title)
  const [description, setDescription] = useState(item.description)

  const handleUpdate = async () => {
    await updateItem(item.id, { title, description })
    setIsEditing(false)
  }

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "12px",
        marginBottom: "10px",
        borderRadius: "6px",
      }}
    >
      {isEditing ? (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <br />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <br />
          <button onClick={handleUpdate} disabled={loading}>
            Save
          </button>
          <button onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <small>{formatDate(item.createdAt)}</small>
          <br />
          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>
          <button
            onClick={() => deleteItem(item.id)}
            disabled={loading}
          >
            Delete
          </button>
        </>
      )}
    </div>
  )
}