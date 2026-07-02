<template>
  <div class="space-y-3">
    <!-- Categories -->
    <div class="flex flex-wrap gap-2">
      <button
        v-for="cat in categories"
        :key="cat"
        class="filter-chip"
        :class="{ active: store.activeCategory === cat }"
        @click="store.setCategory(cat)"
      >
        {{ cat }}
      </button>
    </div>

    <!-- Sort -->
    <div class="flex items-center gap-3 pt-1">
      <span class="text-xs text-slate flex-shrink-0">Sort by</span>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="opt in sortOptions"
          :key="opt.value"
          class="filter-chip text-xs inline-flex items-center gap-1.5"
          :class="{ active: store.activeSort === opt.value }"
          @click="store.setSort(opt.value)"
        >
          <span class="opacity-60">{{ opt.icon }}</span>
          {{ opt.label }}
        </button>
      </div>
      <button
        v-if="store.activeCategory || store.activeTags.length || store.searchQuery"
        class="ml-auto text-xs text-slate/60 hover:text-slate transition-colors flex items-center gap-1"
        @click="store.clearFilters"
      >
        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
        Clear
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDomainsStore } from '../../stores/domainsStore'
import { sortOptions } from '../../composables/useSort'

const store = useDomainsStore()

const categories = [
  'Fintech', 'SaaS', 'AI', 'Arabic Names', 'Brandable',
  'Premium One-Word', 'Regional', 'Food', 'EdTech', 'Health'
]
</script>
