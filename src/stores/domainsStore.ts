import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import domainsData, { type Domain } from '../data/domains'
import { sortDomains } from '../composables/useSort'

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'score' | 'length' | 'newest'
export type CategoryFilter = string | null

export const useDomainsStore = defineStore('domains', () => {
  const domains = ref<Domain[]>(domainsData)
  const searchQuery = ref('')
  const activeCategory = ref<CategoryFilter>(null)
  const activeSort = ref<SortOption>('featured')
  const activeTags = ref<string[]>([])
  const isLoading = ref(false)
  const compareList = ref<string[]>([])
  const priceRange = ref<[number, number]>([0, 20000])

  const allCategories = computed(() => {
    const cats = new Set<string>()
    domains.value.forEach(d => d.category.forEach(c => cats.add(c)))
    return Array.from(cats).sort()
  })

  const allTags = computed(() => {
    const tags = new Set<string>()
    domains.value.forEach(d => d.tags.forEach(t => tags.add(t)))
    return Array.from(tags).sort()
  })

  const filteredDomains = computed(() => {
    let result = [...domains.value]

    // Search
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase()
      result = result.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.tld.includes(q) ||
        d.category.some(c => c.toLowerCase().includes(q)) ||
        d.tags.some(t => t.toLowerCase().includes(q)) ||
        d.bestFor.some(b => b.toLowerCase().includes(q))
      )
    }

    // Category filter
    if (activeCategory.value) {
      result = result.filter(d => d.category.includes(activeCategory.value!))
    }

    // Tag filter
    if (activeTags.value.length > 0) {
      result = result.filter(d =>
        activeTags.value.some(tag => d.tags.includes(tag))
      )
    }

    // Price range
    result = result.filter(d =>
      d.price >= priceRange.value[0] && d.price <= priceRange.value[1]
    )

    // Sort — comparator logic lives in composables/useSort.ts so the store
    // and any other component that needs to sort domains share one definition.
    return sortDomains(result, activeSort.value)
  })

  const featuredDomains = computed(() =>
    domains.value.filter(d => d.isFeatured).slice(0, 6)
  )

  const premiumDomains = computed(() =>
    domains.value.filter(d => d.isPremium)
  )

  const getDomainById = (id: string) =>
    domains.value.find(d => d.id === id)

  const getDomainsByCategory = (category: string) =>
    domains.value.filter(d => d.category.includes(category))

  function setSearch(q: string) {
    searchQuery.value = q
  }

  function setCategory(cat: CategoryFilter) {
    activeCategory.value = activeCategory.value === cat ? null : cat
  }

  function setSort(sort: SortOption) {
    activeSort.value = sort
  }

  function toggleTag(tag: string) {
    const idx = activeTags.value.indexOf(tag)
    if (idx === -1) {
      activeTags.value.push(tag)
    } else {
      activeTags.value.splice(idx, 1)
    }
  }

  function clearFilters() {
    searchQuery.value = ''
    activeCategory.value = null
    activeTags.value = []
    activeSort.value = 'featured'
    priceRange.value = [0, 20000]
  }

  function toggleCompare(id: string) {
    const idx = compareList.value.indexOf(id)
    if (idx === -1 && compareList.value.length < 3) {
      compareList.value.push(id)
    } else if (idx !== -1) {
      compareList.value.splice(idx, 1)
    }
  }

  return {
    domains,
    searchQuery,
    activeCategory,
    activeSort,
    activeTags,
    isLoading,
    compareList,
    priceRange,
    allCategories,
    allTags,
    filteredDomains,
    featuredDomains,
    premiumDomains,
    getDomainById,
    getDomainsByCategory,
    setSearch,
    setCategory,
    setSort,
    toggleTag,
    clearFilters,
    toggleCompare
  }
})
