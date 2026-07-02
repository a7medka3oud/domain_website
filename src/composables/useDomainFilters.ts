import { computed } from 'vue'
import { useDebounceFn, watchDebounced } from '@vueuse/core'
import { useDomainsStore, type SortOption } from '../stores/domainsStore'

/**
 * Keeps the Browse page's filters in sync with the URL's query string.
 *
 * Why this matters for a marketplace: a person filtering for, say,
 * "Arabic Names under $5,000" should be able to copy the link and send
 * it to a partner, or refresh the page, without losing that filtered view.
 * The Pinia store stays the single source of truth for state — this
 * composable only mirrors that state into the address bar.
 */
export function useDomainFilters() {
  const store = useDomainsStore()

  /** Reads ?q=&category=&sort=&tags= from the current URL once on page load. */
  function restoreFromUrl() {
    const params = new URLSearchParams(window.location.search)
    const q = params.get('q')
    const category = params.get('category')
    const sort = params.get('sort') as SortOption | null
    const tags = params.get('tags')

    if (q) store.setSearch(q)
    if (category) store.setCategory(category)
    if (sort) store.setSort(sort)
    if (tags) tags.split(',').filter(Boolean).forEach(tag => store.toggleTag(tag))
  }

  /** Mirrors store state -> URL, debounced so fast typing doesn't spam history. */
  watchDebounced(
    () => [
      store.searchQuery,
      store.activeCategory,
      store.activeSort,
      store.activeTags.join(','),
    ],
    () => {
      const params = new URLSearchParams(window.location.search)

      store.searchQuery ? params.set('q', store.searchQuery) : params.delete('q')
      store.activeCategory ? params.set('category', store.activeCategory) : params.delete('category')
      store.activeSort !== 'featured' ? params.set('sort', store.activeSort) : params.delete('sort')
      store.activeTags.length ? params.set('tags', store.activeTags.join(',')) : params.delete('tags')

      const query = params.toString()
      const newUrl = `${window.location.pathname}${query ? `?${query}` : ''}`
      window.history.replaceState({}, '', newUrl)
    },
    { debounce: 400 }
  )

  const hasActiveFilters = computed(
    () => !!store.searchQuery || !!store.activeCategory || store.activeTags.length > 0
  )

  const resultLabel = computed(() => {
    const count = store.filteredDomains.length
    return `${count} ${count === 1 ? 'domain' : 'domains'}`
  })

  return { restoreFromUrl, hasActiveFilters, resultLabel }
}

/**
 * Debounces search input so the (potentially expensive) filtered list only
 * recomputes once the person pauses typing — not on every keystroke.
 * Used by DomainSearchBar.
 */
export function useDebouncedSearch(delayMs = 250) {
  const store = useDomainsStore()

  const setSearchDebounced = useDebounceFn((value: string) => {
    store.setSearch(value)
  }, delayMs)

  return { setSearchDebounced }
}
