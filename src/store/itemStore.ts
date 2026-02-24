import { create } from "zustand"
import { persist, devtools } from "zustand/middleware"
import { Item } from "@/types/item"

interface ItemState {
  items: Item[]
  searchTerm: string
  loading: boolean
  error: string | null

  addItem: (item: Item) => Promise<void>
  updateItem: (id: string, data: Partial<Item>) => Promise<void>
  deleteItem: (id: string) => Promise<void>
  setSearchTerm: (term: string) => void
}

export const useItemStore = create<ItemState>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],
        searchTerm: "",
        loading: false,
        error: null,

        addItem: async (item) => {
          try {
            set({ loading: true })
            await new Promise((res) => setTimeout(res, 500))

            set((state) => ({
              items: [...state.items, item],
              loading: false,
            }))
          } catch {
            set({ error: "Failed to add item", loading: false })
          }
        },

        updateItem: async (id, data) => {
          try {
            set({ loading: true })
            await new Promise((res) => setTimeout(res, 300))

            set((state) => ({
              items: state.items.map((i) =>
                i.id === id ? { ...i, ...data } : i
              ),
              loading: false,
            }))
          } catch {
            set({ error: "Update failed", loading: false })
          }
        },

        deleteItem: async (id) => {
          try {
            set({ loading: true })
            await new Promise((res) => setTimeout(res, 300))

            set((state) => ({
              items: state.items.filter((i) => i.id !== id),
              loading: false,
            }))
          } catch {
            set({ error: "Delete failed", loading: false })
          }
        },

        setSearchTerm: (term) => set({ searchTerm: term }),
      }),
      { name: "item-storage" }
    )
  )
)