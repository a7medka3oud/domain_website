<template>
  <div>
    <AppHeader />
    <div class="pt-24 pb-24">
      <!-- Page header -->
      <div class="section-padding max-w-screen-xl mx-auto py-10 border-b border-white/5">
        <div class="flex items-end justify-between gap-4 flex-wrap mb-8">
          <div>
            <p class="section-label mb-2">Browse</p>
            <h1 class="font-display font-bold text-h1 text-ice tracking-tight">
              All Domains
            </h1>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-slate text-sm">
              <span class="text-ice font-semibold">{{ store.filteredDomains.length }}</span>
              of {{ store.domains.length }} domains
            </span>
          </div>
        </div>

        <!-- Search -->
        <div class="max-w-2xl mb-8">
          <DomainSearchBar />
        </div>

        <!-- Filters -->
        <FilterChips />
      </div>

      <!-- Domains grid -->
      <div class="section-padding max-w-screen-xl mx-auto mt-10">
        <TransitionGroup
          name="grid"
          tag="div"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <DomainCard
            v-for="domain in store.filteredDomains"
            :key="domain.id"
            :domain="domain"
          />
        </TransitionGroup>

        <!-- Empty state -->
        <div v-if="store.filteredDomains.length === 0" class="text-center py-24">
          <div class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
               style="background: rgba(14,27,46,0.8); border: 1px solid rgba(255,255,255,0.06);">
            <svg class="w-7 h-7 text-slate" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0"/>
            </svg>
          </div>
          <p class="font-display font-semibold text-lg text-ice mb-2">No domains found</p>
          <p class="text-slate text-sm mb-5">Try a different search or clear your filters.</p>
          <button class="btn-secondary text-sm" @click="store.clearFilters">Clear filters</button>
        </div>
      </div>
    </div>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'
import DomainSearchBar from '../components/marketplace/DomainSearchBar.vue'
import FilterChips from '../components/marketplace/FilterChips.vue'
import DomainCard from '../components/marketplace/DomainCard.vue'
import { useDomainsStore } from '../stores/domainsStore'
import { useDomainFilters } from '../composables/useDomainFilters'

const store = useDomainsStore()
const { restoreFromUrl } = useDomainFilters()

// If someone arrives via a shared link like /browse?q=fintech&category=SaaS,
// pre-fill the filters so they see exactly the same results that were shared.
onMounted(() => {
  restoreFromUrl()
})
</script>

<style scoped>
.grid-move {
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.grid-enter-active {
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
.grid-leave-active {
  transition: all 0.2s ease;
  position: absolute;
}
.grid-enter-from,
.grid-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(8px);
}
</style>
