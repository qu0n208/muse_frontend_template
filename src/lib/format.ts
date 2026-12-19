/** Shared date/number formatting. Keep locale decisions in one place. */
const dateFormatter = new Intl.DateTimeFormat('ja-JP', { dateStyle: 'medium' })
const dateTimeFormatter = new Intl.DateTimeFormat('ja-JP', { dateStyle: 'medium', timeStyle: 'short' })
const numberFormatter = new Intl.NumberFormat('ja-JP')

export function formatDate(value: string | Date): string {
  return dateFormatter.format(new Date(value))
}
export function formatDateTime(value: string | Date): string {
  return dateTimeFormatter.format(new Date(value))
}
export function formatNumber(value: number): string {
  return numberFormatter.format(value)
}
