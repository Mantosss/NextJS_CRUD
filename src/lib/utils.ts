
export function formatDate(dateString: string): string {
  const date = new Date(dateString)

  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date)
}


export function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ")
}


export function generateId(): string {
  return crypto.randomUUID()
}


export function safeParse<T>(value: string): T | null {
  try {
    return JSON.parse(value) as T
  } catch {
    return null
  }
}