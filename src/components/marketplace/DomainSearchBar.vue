<template>
  <div class="relative">
    <div class="flex items-center gap-3 px-5 py-4 rounded-2xl transition-all duration-200"
         :style="{
           background: 'rgba(14, 27, 46, 0.8)',
           border: focused ? '1px solid rgba(77,225,255,0.35)' : '1px solid rgba(255,255,255,0.08)',
           boxShadow: focused ? '0 0 0 3px rgba(77,225,255,0.08), 0 4px 30px rgba(0,0,0,0.4)' : '0 2px 20px rgba(0,0,0,0.3)',
           backdropFilter: 'blur(20px)'
         }">
      <!-- Search icon -->
      <svg class="w-5 h-5 flex-shrink-0 transition-colors duration-200"
           :style="{ color: focused ? '#4DE1FF' : '#7C8A96' }"
           fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0"/>
      </svg>

      <!-- Input -->
      <input
        ref="inputRef"
        v-model="query"
        type="text"
        :placeholder="placeholder"
        class="search-input flex-1 bg-transparent text-ice placeholder-slate/50 focus:outline-none"
        style="font-size: 16px; font-family: 'Manrope', sans-serif;"
        @focus="focused = true"
        @blur="focused = false"
        @keydown.enter="onSearch"
        @keydown.escape="clear"
        @input="onInput"
      />

      <!-- Clear button -->
      <Transition name="fade">
        <button
          v-if="query.length > 0"
          class="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-150 flex-shrink-0"
          style="background: rgba(255,255,255,0.08); color: #7C8A96;"
          @click="clear"
        >
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </Transition>

      <!-- Search button -->
      <button
        class="btn-primary flex-shrink-0 px-5 py-2.5 text-sm hidden sm:inline-flex"
        @click="onSearch"
      >
        Search
      </button>
    </div>

    <!-- Result count -->
    <Transition name="fade">
      <p v-if="resultCount !== undefined && query.length > 0"
         class="absolute -bottom-7 left-1 text-xs text-slate">
        <span class="text-cyan-accent font-semibold">{{ resultCount }}</span>
        {{ resultCount === 1 ? 'domain' : 'domains' }} found
      </p>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useDomainsStore } from '../../stores/domainsStore'
import { useDebouncedSearch } from '../../composables/useDomainFilters'

const props = withDefaults(defineProps<{
  placeholder?: string
  resultCount?: number
}>(), {
  placeholder: 'Search by name or category…',
})

const emit = defineEmits<{
  search: [query: string]
}>()

const store = useDomainsStore()
const query = ref(store.searchQuery)
const focused = ref(false)
const inputRef = ref<HTMLInputElement | null>(null)

// While typing, the store updates on a short debounce — this means the
// filtered grid doesn't re-render on every single keystroke, only once
// typing pauses for ~250ms. Pressing Enter or clicking "Search" still
// applies the query immediately.
const { setSearchDebounced } = useDebouncedSearch(250)

function onInput() {
  setSearchDebounced(query.value)
  emit('search', query.value)
}

function onSearch() {
  store.setSearch(query.value)
  emit('search', query.value)
}

function clear() {
  query.value = ''
  store.setSearch('')
  emit('search', '')
  inputRef.value?.focus()
}

watch(() => store.searchQuery, (val) => {
  if (val !== query.value) query.value = val
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
