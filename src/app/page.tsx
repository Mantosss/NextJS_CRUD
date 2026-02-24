import ItemForm from "@/components/forms/ItemForm"
import ItemList from "@/components/items/ItemList"
import SearchBar from "@/components/items/SearchBar"

export default function HomePage() {
  return (
    <main>
      <SearchBar />
      <ItemForm />
      <ItemList />
    </main>
  )}