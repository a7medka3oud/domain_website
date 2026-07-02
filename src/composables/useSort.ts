import type { Domain } from '../data/domains'
import type { SortOption } from '../stores/domainsStore'

export interface SortMeta {
  value: SortOption
  label: string
  icon: string
}

/**
 * Single source of truth for sort options shown in the UI (used by FilterChips)
 * and the comparator logic that actually orders a list of domains (used by the
 * Pinia store). Keeping both in one file means a new sort mode only needs to be
 * added here, instead of edited in multiple components.
 */
export const sortOptions: SortMeta[] = [
  { value: 'featured', label: 'Featured', icon: '★' },
  { value: 'score', label: 'NameScore', icon: '◈' },
  { value: 'price-asc', label: 'Price ↑', icon: '↑' },
  { value: 'price-desc', label: 'Price ↓', icon: '↓' },
  { value: 'length', label: 'Short first', icon: '◉' },
  { value: 'newest', label: 'Newest', icon: '✦' },
]

/**
 * Pure function: takes a list of domains and a sort mode, returns a new
 * sorted array. "Pure" means it never changes the original list and always
 * gives the same output for the same input — easy to test, easy to reuse
 * anywhere (store, a collection page, a comparison panel, etc).
 */
export function sortDomains(domains: Domain[], sortBy: SortOption): Domain[] {
  const list = [...domains]

  switch (sortBy) {
    case 'featured':
      return list.sort((a, b) => {
        if (a.isFeatured && !b.isFeatured) return -1
        if (!a.isFeatured && b.isFeatured) return 1
        return b.nameScore - a.nameScore
      })
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price)
    case 'score':
      return list.sort((a, b) => b.nameScore - a.nameScore)
    case 'length':
      return list.sort((a, b) => (a.length || a.name.length) - (b.length || b.name.length))
    case 'newest':
      return list.sort((a, b) => (b.registered || '').localeCompare(a.registered || ''))
    default:
      return list
  }
}

/**
 * Composable wrapper. Components call useDomainSort() to get the sort
 * metadata for rendering chips, the sort function itself, and a shared
 * price formatter so every price on the site reads exactly the same way
 * (e.g. "$12,500" not "$12500" or "12,500 USD").
 */
export function useDomainSort() {
  function formatPrice(price: number, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(price)
  }

  return { sortOptions, sortDomains, formatPrice }
}
