"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { itemSchema, ItemFormData } from "@/schemas/itemSchema"
import { useItemStore } from "@/store/itemStore"
import { v4 as uuid } from "uuid"

export default function ItemForm() {
  const addItem = useItemStore((s) => s.addItem)
  const loading = useItemStore((s) => s.loading)

  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<ItemFormData>({
      resolver: zodResolver(itemSchema),
    })

  const onSubmit = async (data: ItemFormData) => {
    await addItem({
      id: uuid(),
      ...data,
      createdAt: new Date().toISOString(),
    })
    reset()
  }

  return (
    <div >
    <form onSubmit={handleSubmit(onSubmit)}>
      <input placeholder="Title" {...register("title")} />
      <p>{errors.title?.message}</p>

      <input placeholder="Description" {...register("description")} />
      <p>{errors.description?.message}</p>

      <button disabled={loading}>
        {loading ? "Adding..." : "Add Item"}
      </button>
    </form>
    </div>
  )
}